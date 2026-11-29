// File: frontend/components/activity/AnswerTile/AnswerTile.js
// Purpose: One coloured answer tile: the letter box, the shape (triangle, circle, square,
//          star) and the answer text. Colours and shapes repeat after D. It is a button when
//          it can be picked, otherwise a plain box. Sizes are in em, so the parent sets the scale.
// Source: docs/design/screens/QZ-03.html, POL-03.html, TF-03.html (answer tiles)
// Screens: POL-03, TF-03, QZ-03 (and the live answer screens)

import Icon from "@/components/ui/Icon/Icon";
import styles from "./AnswerTile.module.css";

const looks = [
  { colour: styles.a, shape: "shape-triangle", name: "triangle" },
  { colour: styles.b, shape: "shape-circle", name: "circle" },
  { colour: styles.c, shape: "shape-square", name: "square" },
  { colour: styles.d, shape: "shape-star", name: "star" },
];

// index picks the letter, colour and shape; selected draws it pressed; dimmed fades it.
// onClick makes it a button.
export default function AnswerTile({ index, letter, text, selected = false, dimmed = false, onClick }) {
  const look = looks[index % looks.length];
  const classes = [styles.tile, look.colour];
  if (selected) {
    classes.push(styles.selected);
  }
  if (dimmed) {
    classes.push(styles.dimmed);
  }

  const content = (
    <>
      <span className={styles.top}>
        <span className={styles.letter}>{letter}</span>
        <Icon name={look.shape} />
      </span>
      <span className={styles.text}>{text}</span>
    </>
  );
  const label = letter + ", " + look.name + ": " + text;

  if (onClick) {
    return (
      <button type="button" className={classes.join(" ")} aria-label={label} aria-pressed={selected} onClick={onClick}>
        {content}
      </button>
    );
  }
  return (
    <div className={classes.join(" ")} aria-label={label}>
      {content}
    </div>
  );
}
