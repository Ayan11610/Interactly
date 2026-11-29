// File: frontend/app/instructor/live-control/_live/PeopleCard.js
// Purpose: The Participants panel of the live control page, so the instructor never has to
//          leave the session to manage people: everyone still in (the waiting room first) with
//          their status, how many activities they answered, Admit and Remove (POP-09).
//          It reloads whenever the control panel gets a live update (changes).
// Source: docs/design/screens/LC-07.dc.html (Participant Management Panel)
// Screens: LC-07, POP-09

"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import Table from "@/components/ui/Table/Table";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchParticipants, admitParticipant } from "@/services/participantService";
import RemoveParticipantDialog from "@/components/session/RemoveParticipantDialog/RemoveParticipantDialog";
import { participantColumns, buildParticipantRow } from "@/components/session/participantRows/participantRows";
import styles from "./PeopleCard.module.css";

// The design's columns: everything but "Joined"
const columns = participantColumns.filter((column) => column.key !== "joined");

// Waiting people first, then everyone else still in the session
function peopleStillIn(participants) {
  const waiting = participants.filter((person) => person.connectionStatus === "waiting");
  const inside = participants.filter((person) => person.connectionStatus === "connected" || person.connectionStatus === "away");
  return waiting.concat(inside);
}

// sessionId is the running session; changes goes up on every live update
export default function PeopleCard({ sessionId, changes }) {
  const { session } = useAuth();
  const { data, refresh } = useApiData((token) => fetchParticipants(token, sessionId), sessionId + ":" + changes);
  const [toRemove, setToRemove] = useState(null);
  const [actionError, setActionError] = useState("");

  // Lets one person in from the waiting room
  async function handleAdmit(participant) {
    setActionError("");
    try {
      await admitParticipant(session.access_token, sessionId, participant.id);
      refresh();
    } catch (err) {
      setActionError(err.message);
    }
  }

  // Closes the pop-up and reloads the list
  function handleRemoved() {
    setToRemove(null);
    refresh();
  }

  const people = data ? peopleStillIn(data.participants) : [];
  const rows = [];
  for (const person of people) {
    rows.push(buildParticipantRow(person, data.activitiesRun, handleAdmit, setToRemove));
  }

  return (
    <Card>
      <div className={styles.head}>
        <h3 className={styles.title}>Participants · {people.length}</h3>
        <Link href={"/instructor/sessions/" + sessionId + "/participants"} className={styles.link}>
          Full list
        </Link>
      </div>
      {actionError && <Alert tone="error" title="That didn't work">{actionError}</Alert>}
      {data && people.length === 0 && <p className={styles.empty}>Nobody is here yet. People appear as soon as they join.</p>}
      {rows.length > 0 && <Table columns={columns} rows={rows} caption="Participants in this session" />}
      {toRemove && (
        <RemoveParticipantDialog sessionId={sessionId} participant={toRemove} onRemoved={handleRemoved} onClose={() => setToRemove(null)} />
      )}
    </Card>
  );
}
