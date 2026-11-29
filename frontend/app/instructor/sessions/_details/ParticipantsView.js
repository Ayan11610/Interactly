// File: frontend/app/instructor/sessions/_details/ParticipantsView.js
// Purpose: Session Participants: everyone who joined, with status filters (counts in the
//          chips), search, Admit for the waiting room and Remove (POP-09). "Message everyone"
//          is greyed out (messaging is not in phase 1).
//          The list updates live as people join, leave or wait (Socket.IO). With nobody yet it
//          shows the shared empty state (ST-14 text).
// Source: docs/design/screens/SM-09.html, ST-14.html
// Screens: SM-09 Session Participants, ST-14, POP-09, ERR-08

"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Button from "@/components/ui/Button/Button";
import Table from "@/components/ui/Table/Table";
import TextField from "@/components/ui/TextField/TextField";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { useHostUpdates } from "@/hooks/useHostUpdates";
import { fetchSession } from "@/services/sessionService";
import { fetchParticipants, admitParticipant } from "@/services/participantService";
import BackLink from "@/components/ui/BackLink/BackLink";
import RemoveParticipantDialog from "@/components/session/RemoveParticipantDialog/RemoveParticipantDialog";
import { participantFilters, participantColumns, matchesFilter, buildParticipantRow } from "@/components/session/participantRows/participantRows";
import shared from "@/styles/page.module.css";

// Loads the session (for its title) and its participants together
async function loadBoth(token, sessionId) {
  const loadedSession = await fetchSession(token, sessionId);
  const list = await fetchParticipants(token, sessionId);
  return { session: loadedSession, participants: list.participants, activitiesRun: list.activitiesRun };
}

// Counts the participants that fit one filter chip
function countFor(participants, filter) {
  let count = 0;
  for (const participant of participants) {
    if (matchesFilter(participant, filter)) {
      count = count + 1;
    }
  }
  return count;
}

// sessionId comes from the URL
export default function ParticipantsView({ sessionId }) {
  const { session } = useAuth();
  const { data, error, errorStatus, retry, refresh, setData } = useApiData((token) => loadBoth(token, sessionId), sessionId);
  useHostUpdates(sessionId, refresh);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [toRemove, setToRemove] = useState(null);
  const [actionError, setActionError] = useState("");

  if (error) {
    return <ErrorState title="The participant list didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={320} />;
  }

  // Puts one changed participant back into the list
  function replaceParticipant(updated) {
    const participants = [];
    for (const item of data.participants) {
      if (item.id === updated.id) {
        participants.push({ ...item, ...updated });
      } else {
        participants.push(item);
      }
    }
    setData({ ...data, participants: participants });
  }

  // Lets one person in from the waiting room
  async function handleAdmit(participant) {
    setActionError("");
    try {
      const updated = await admitParticipant(session.access_token, sessionId, participant.id);
      replaceParticipant(updated);
    } catch (err) {
      setActionError(err.message);
    }
  }

  // Closes the pop-up and shows the removed person's new status
  function handleRemoved(updated) {
    setToRemove(null);
    replaceParticipant(updated);
  }

  const base = "/instructor/sessions/" + sessionId;
  const words = search.trim().toLowerCase();
  const rows = [];
  for (const participant of data.participants) {
    if (matchesFilter(participant, filter) && participant.displayName.toLowerCase().includes(words)) {
      rows.push(buildParticipantRow(participant, data.activitiesRun, handleAdmit, setToRemove));
    }
  }
  const messageButton = <Button icon="mail" size="md" disabled title="Coming soon">Message everyone</Button>;

  return (
    <>
      <PageHeader screenId="SM-09" eyebrow={data.session.title} title="Session participants" actions={messageButton} />
      <BackLink href={base}>{data.session.title}</BackLink>
      {actionError && <Alert tone="error" title="That didn't work">{actionError}</Alert>}
      {data.participants.length === 0 && (
        <EmptyState title="No participants yet" text="People appear here after they join one of your sessions." actionLabel="Share a join code" actionHref={base + "/access"} />
      )}
      {data.participants.length > 0 && (
        <div className={shared.toolbar}>
          <div className={shared.search}>
            <TextField type="search" icon="search" aria-label="Search people" placeholder="Search people" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          {participantFilters.map((item) => (
            <button key={item.value} type="button" className={shared.chip} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>
              {item.label} {countFor(data.participants, item.value)}
            </button>
          ))}
        </div>
      )}
      {data.participants.length > 0 && rows.length === 0 && <p className={shared.noMatch}>Nobody matches these filters.</p>}
      {rows.length > 0 && <Table columns={participantColumns} rows={rows} caption="Session participants" />}
      {toRemove && (
        <RemoveParticipantDialog
          sessionId={sessionId}
          participant={toRemove}
          onRemoved={handleRemoved}
          onClose={() => setToRemove(null)}
        />
      )}
    </>
  );
}
