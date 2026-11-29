// File: frontend/app/instructor/activity-bank/_editor/SettingsPanel.js
// Purpose: The Settings card of the activity editor. Each type has its own settings:
//          Poll - more than one choice, live bars, anonymous;
//          True / False - timer, points, show results, retries;
//          Quiz - timer, points with or without the speed bonus, shuffle, golden question.
//          Every change is saved at once.
// Source: docs/design/screens/POL-01.html, TF-01.html, QZ-01.html (Settings panel)
// Screens: POL-01, TF-01, QZ-01 (and the -02 editors)

import Card from "@/components/ui/Card/Card";
import Select from "@/components/ui/Select/Select";
import Toggle from "@/components/ui/Toggle/Toggle";
import { timerChoices } from "@/utils/activityContent";
import styles from "./ActivityEditor.module.css";

const trueFalsePoints = [
  { value: "50", label: "50 per correct item" },
  { value: "100", label: "100 per correct item" },
  { value: "200", label: "200 per correct item" },
];

// Quiz points: the value joins the points and whether the speed bonus is on, e.g. "100-bonus"
const quizPoints = [
  { value: "100-bonus", label: "100 + speed bonus" },
  { value: "100-plain", label: "100, no speed bonus" },
  { value: "200-bonus", label: "200 + speed bonus" },
  { value: "200-plain", label: "200, no speed bonus" },
];

// content is the editor's content; onSave(next) saves a change
export default function SettingsPanel({ type, content, onSave }) {
  const settings = content.settings;

  // Saves one setting
  function setSetting(name, value) {
    onSave({ ...content, settings: { ...settings, [name]: value } });
  }

  // Saves the timer ("" = no time limit)
  function handleTimer(event) {
    let duration = null;
    if (event.target.value !== "") {
      duration = Number(event.target.value);
    }
    onSave({ ...content, duration: duration });
  }

  // Saves the quiz points choice, which sets both points and speedBonus
  function handleQuizPoints(event) {
    const parts = event.target.value.split("-");
    const changed = { ...settings, points: Number(parts[0]), speedBonus: parts[1] === "bonus" };
    onSave({ ...content, settings: changed });
  }

  let timerValue = "";
  if (content.duration !== null) {
    timerValue = String(content.duration);
  }

  return (
    <Card>
      <h3 className={styles.sectionTitle}>Settings</h3>
      <div className={styles.settings}>
        {type === "poll" && (
          <>
            <Toggle label="Allow more than one choice" checked={settings.multipleChoice} onChange={(value) => setSetting("multipleChoice", value)} />
            <Toggle label="Show live bars to the room" checked={settings.showLiveBars} onChange={(value) => setSetting("showLiveBars", value)} />
            <Toggle label="Anonymous" checked={settings.anonymous} onChange={(value) => setSetting("anonymous", value)} />
          </>
        )}
        {type !== "poll" && <Select label="Timer" options={timerChoices} value={timerValue} onChange={handleTimer} />}
        {type === "true_false" && (
          <>
            <Select label="Points" options={trueFalsePoints} value={String(settings.points)} onChange={(event) => setSetting("points", Number(event.target.value))} />
            <Toggle
              label="Show results to students"
              description="After the activity closes"
              checked={settings.showResults}
              onChange={(value) => setSetting("showResults", value)}
            />
            <Toggle label="Allow retries" checked={settings.allowRetries} onChange={(value) => setSetting("allowRetries", value)} />
          </>
        )}
        {type === "quiz" && (
          <>
            <Select
              label="Points"
              options={quizPoints}
              value={settings.points + "-" + (settings.speedBonus ? "bonus" : "plain")}
              onChange={handleQuizPoints}
            />
            <Toggle label="Shuffle answers" checked={settings.shuffleAnswers} onChange={(value) => setSetting("shuffleAnswers", value)} />
            <Toggle
              label="Golden question"
              description="Double points, gold border"
              checked={settings.goldenQuestion}
              onChange={(value) => setSetting("goldenQuestion", value)}
            />
          </>
        )}
      </div>
    </Card>
  );
}
