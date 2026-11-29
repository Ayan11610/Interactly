// File: frontend/app/(participant)/live/_live/PeopleRow.js
// Purpose: The overlapping avatars of the people who joined and "18 joined". The count and
//          names update live as people come and go.
// Source: docs/design/screens/SM-14.html (avatars and count)
// Screens: SM-14 Session Lobby

import { getInitials } from "@/utils/userDisplay";
import styles from "./Lobby.module.css";

// The avatar colours and shapes take turns, as in the design
const tints = ["var(--bg-tint)", "var(--tint-mint)", "var(--tint-peach)", "var(--tint-lime)"];

// people = { names, connectedCount }
export default function PeopleRow({ people }) {
  return (
    <div className={styles.people}>
      <div className={styles.avatars} aria-hidden="true">
        {people.names.map((name, index) => {
          let shape = styles.square;
          if (index % 2 === 0) {
            shape = styles.round;
          }
          return (
            <span key={index} className={styles.avatar + " " + shape} style={{ background: tints[index % tints.length] }}>
              {getInitials(name)}
            </span>
          );
        })}
      </div>
      <span className={styles.joined} aria-live="polite">
        <span key={people.connectedCount} className={styles.count}>{people.connectedCount}</span> joined
      </span>
    </div>
  );
}
