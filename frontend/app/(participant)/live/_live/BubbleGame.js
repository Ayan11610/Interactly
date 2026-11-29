// File: frontend/app/(participant)/live/_live/BubbleGame.js
// Purpose: "Pop bubbles while you wait": seven bubbles to tap while the lobby waits. A popped
//          bubble comes back after a moment. It only runs on the phone; nothing is saved.
// Source: docs/design/screens/SM-14.html (bubble game)
// Screens: SM-14 Session Lobby, SM-15

"use client";

import { useState } from "react";
import styles from "./Lobby.module.css";

// Bubble positions and sizes from the design: [left, top, size] in pixels
const spots = [[24, 52, 52], [104, 112, 44], [170, 44, 58], [250, 120, 46], [292, 46, 50], [58, 150, 44], [200, 160, 44]];
const tints = ["var(--bg-tint)", "var(--tint-peach)", "var(--tint-mint)", "var(--tint-lime)"];

// Shows the bubbles and the popped counter
export default function BubbleGame() {
  const [popped, setPopped] = useState(0);
  const [gone, setGone] = useState([]);

  // Pops one bubble and brings it back after 2.2 seconds
  function pop(index) {
    setPopped(popped + 1);
    setGone((list) => list.concat(index));
    setTimeout(() => {
      setGone((list) => list.filter((item) => item !== index));
    }, 2200);
  }

  return (
    <section aria-label="Bubble game" className={styles.game}>
      <div className={styles.gameHead}>
        <span className={styles.gameTitle}>Pop bubbles while you wait</span>
        <span className={styles.popped}>popped {popped}</span>
      </div>
      {spots.map((spot, index) => {
        if (gone.includes(index)) {
          return null;
        }
        const place = { left: spot[0] + "px", top: spot[1] + "px", width: spot[2] + "px", height: spot[2] + "px", background: tints[index % tints.length] };
        return <button key={index} type="button" aria-label="Pop bubble" className={styles.bubble} style={place} onClick={() => pop(index)} />;
      })}
    </section>
  );
}
