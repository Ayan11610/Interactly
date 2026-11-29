// File: frontend/components/session/participantRows/participantRows.js
// Purpose: The status names, filters and table rows of the participant list.
//          "Answered" shows how many of the session's answered activities this person answered.
// Source: docs/design/screens/SM-09.html
// Screens: SM-09 Session Participants, LC-07 Participant Management Panel

import Avatar from "@/components/ui/Avatar/Avatar";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import { getInitials } from "@/utils/userDisplay";
import { formatClock } from "@/utils/sessionFormat";
import styles from "./participantRows.module.css";

// The filter chips, in the design's order (Waiting added for the waiting room)
export const participantFilters = [
  { value: "", label: "All" },
  { value: "waiting", label: "Waiting" },
  { value: "connected", label: "Connected" },
  { value: "away", label: "Away" },
  { value: "left", label: "Left" },
];

export const participantColumns = [
  { key: "name", label: "Name" },
  { key: "status", label: "Status" },
  { key: "answered", label: "Answered" },
  { key: "joined", label: "Joined" },
  { key: "actions", label: "" },
];

const statusBadges = {
  waiting: { tone: "lemon", label: "Waiting" },
  connected: { tone: "mint", label: "Connected" },
  away: { tone: "cream", label: "Away" },
  left: { tone: "white", label: "Left" },
  removed: { tone: "peach", label: "Removed" },
};

// Returns true if the participant fits the filter ("left" also shows removed people)
export function matchesFilter(participant, filter) {
  if (filter === "") {
    return true;
  }
  if (filter === "left") {
    return participant.connectionStatus === "left" || participant.connectionStatus === "removed";
  }
  return participant.connectionStatus === filter;
}

// Builds one table row; activitiesRun is the "of" in "2/2"; onAdmit / onRemove run from the buttons
export function buildParticipantRow(participant, activitiesRun, onAdmit, onRemove) {
  const badge = statusBadges[participant.connectionStatus];
  let name = participant.displayName;
  if (participant.isGuest) {
    name = name + " (guest)";
  }
  const stillIn = participant.connectionStatus !== "left" && participant.connectionStatus !== "removed";

  return {
    name: (
      <span className={styles.person}>
        <Avatar initials={getInitials(participant.displayName)} size={30} decorative />
        {name}
      </span>
    ),
    status: (
      <Badge tone={badge.tone} live={participant.connectionStatus === "connected"}>
        {badge.label}
      </Badge>
    ),
    answered: activitiesRun > 0 ? participant.answeredCount + "/" + activitiesRun : "—",
    joined: formatClock(participant.joinedAt),
    actions: (
      <span className={styles.rowActions}>
        {participant.connectionStatus === "waiting" && (
          <Button variant="primary" onClick={() => onAdmit(participant)}>
            Admit
          </Button>
        )}
        {stillIn && <Button onClick={() => onRemove(participant)}>Remove</Button>}
      </span>
    ),
  };
}
