// File: frontend/app/instructor/activity-bank/_editor/OptionRow.js
// Purpose: One answer option in the editor: its coloured letter, the text box, the "Correct"
//          button (not for polls) and the remove button. True / False options keep their fixed
//          text and cannot be removed.
// Source: docs/design/screens/QZ-02.html, POL-02.html, TF-02.html (option rows)
// Screens: POL-02, TF-02, QZ-02

import Icon from "@/components/ui/Icon/Icon";
import IconButton from "@/components/ui/IconButton/IconButton";
import { letters } from "@/utils/activityContent";
import styles from "./OptionRow.module.css";

const letterColours = [styles.letterA, styles.letterB, styles.letterC, styles.letterD];

// option is { text, correct }; index is its place; type is the activity type.
// onText(text) while typing, onSave() when the box is left, onCorrect() / onRemove() on click.
export default function OptionRow({ option, index, type, canRemove, onText, onSave, onCorrect, onRemove }) {
  const letter = letters[index];
  const fixed = type === "true_false";
  let rowClass = styles.option;
  if (option.correct) {
    rowClass = styles.option + " " + styles.correctOption;
  }

  return (
    <div className={rowClass}>
      <span className={styles.letter + " " + letterColours[index % 4]}>{letter}</span>
      <input
        className={styles.optionInput}
        aria-label={"Option " + letter}
        value={option.text}
        maxLength={80}
        readOnly={fixed}
        placeholder={"Option " + letter}
        onChange={(event) => onText(event.target.value)}
        onBlur={onSave}
      />
      {type !== "poll" && (
        <button
          type="button"
          className={option.correct ? styles.correctButton + " " + styles.correctOn : styles.correctButton}
          aria-pressed={option.correct}
          aria-label={"Option " + letter + " is correct"}
          onClick={onCorrect}
        >
          <Icon name="check" size={16} />
          Correct
        </button>
      )}
      {!fixed && (
        <IconButton icon="trash" label={"Remove option " + letter} bare onClick={onRemove} disabled={!canRemove} />
      )}
    </div>
  );
}
