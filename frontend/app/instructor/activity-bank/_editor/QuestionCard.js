// File: frontend/app/instructor/activity-bank/_editor/QuestionCard.js
// Purpose: The middle card of the activity editor: the type chip, the question box and the
//          answer options with their answer key, plus "Add option" (up to six; True / False
//          always has two).
// Source: docs/design/screens/QZ-02.html, POL-02.html, TF-02.html
// Screens: POL-02 Poll Options Editor, TF-02 Statement & Answer Configuration, QZ-02 Quiz Question Editor

import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import TextField from "@/components/ui/TextField/TextField";
import { activityTypes, getActivityTypeLabel } from "@/utils/activityTypes";
import { maxOptions } from "@/utils/activityContent";
import OptionRow from "./OptionRow";
import styles from "./ActivityEditor.module.css";

// The label of the question box per type
const questionLabels = { poll: "Question or prompt", true_false: "Statement", quiz: "Question or prompt" };

// content is the editor's { question, options, ... }; onChange(next) updates the page only,
// onSave(next) updates and saves
export default function QuestionCard({ type, content, onChange, onSave }) {
  // Returns a copy of the options with one option changed
  function changeOption(index, changes) {
    const options = [];
    for (let place = 0; place < content.options.length; place++) {
      if (place === index) {
        options.push({ ...content.options[place], ...changes });
      } else {
        options.push(content.options[place]);
      }
    }
    return options;
  }

  // Marks an option correct. True / False has one right answer; a quiz may have several.
  function handleCorrect(index) {
    if (type === "true_false") {
      const options = [];
      for (let place = 0; place < content.options.length; place++) {
        options.push({ ...content.options[place], correct: place === index });
      }
      onSave({ ...content, options: options });
      return;
    }
    const options = changeOption(index, { correct: !content.options[index].correct });
    onSave({ ...content, options: options });
  }

  // Takes one option out of the list
  function handleRemove(index) {
    const options = content.options.filter((option, place) => place !== index);
    onSave({ ...content, options: options });
  }

  // Adds an empty option at the end
  function handleAdd() {
    onSave({ ...content, options: [...content.options, { text: "", correct: false }] });
  }

  const canAdd = type !== "true_false" && content.options.length < maxOptions;

  return (
    <Card>
      <span className={styles.typeChip} style={{ background: activityTypes[type].tint }}>
        {getActivityTypeLabel(type)}
      </span>
      <div className={styles.question}>
        <TextField
          label={questionLabels[type]}
          value={content.question}
          maxLength={200}
          onChange={(event) => onChange({ ...content, question: event.target.value })}
          onBlur={() => onSave(content)}
        />
      </div>
      <h3 className={styles.sectionTitle}>Content and answer key</h3>
      <div className={styles.options}>
        {content.options.map((option, index) => (
          <OptionRow
            key={index}
            option={option}
            index={index}
            type={type}
            canRemove={content.options.length > 2}
            onText={(text) => onChange({ ...content, options: changeOption(index, { text: text }) })}
            onSave={() => onSave(content)}
            onCorrect={() => handleCorrect(index)}
            onRemove={() => handleRemove(index)}
          />
        ))}
      </div>
      {canAdd && (
        <Button icon="plus" size="md" onClick={handleAdd} className={styles.addOption}>
          Add option
        </Button>
      )}
    </Card>
  );
}
