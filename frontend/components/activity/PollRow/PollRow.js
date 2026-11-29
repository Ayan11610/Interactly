// File: frontend/components/activity/PollRow/PollRow.js
// Purpose: One poll answer on the phone: a white row with a small coloured box holding the
//          shape (triangle, circle, square, star) and the answer text. A picked row turns
//          lemon and lifts. Polls use rows; quizzes and True / False use the big AnswerTiles.
// Source: docs/design/screens/POL-05.html (answer rows)
// Screens: POL-05 Poll Participation

import Icon from "@/components/ui/Icon/Icon";
import styles from "./PollRow.module.css";

const looks = [
  { colour: styles.a, shape: "shape-triangle", name: "triangle" },
  { colour: styles.b, shape: "shape-circle", name: "circle" },
  { colour: styles.c, shape: "shape-square", name: "square" },
  { colour: styles.d, shape: "shape-star", name: "star" },
];

// index picks the colour and shape; letter is only read out by screen readers
export default function PollRow({ index, letter, text, selected = false, onClick }) {
  const look = looks[index % looks.length];
  let rowClass = styles.row;
  if (selected) {
    rowClass = styles.row + " " + styles.selected;
  }

  return (
    <button
      type="button"
      className={rowClass}
      aria-label={letter + ", " + look.name + ": " + text}
      aria-pressed={selected}
      onClick={onClick}
    >
      <span className={styles.shape + " " + look.colour}>
        <Icon name={look.shape} size={16} strokeWidth={2.4} />
      </span>
      <span className={styles.text}>{text}</span>
    </button>
  );
}
