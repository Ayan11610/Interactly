// File: frontend/services/activityContent.js
// Purpose: What the activity editors work with: the starting question for each type, the
//          timer and points choices, the answer letters, and the list of things still missing
//          before an activity can be run. The backend checks the same rules
//          (server/config/activitySettings.js).
// Screens: POL-01 to POL-03, TF-01 to TF-03, QZ-01 to QZ-03

export const timerChoices = [
  { value: "", label: "No time limit" },
  { value: "10", label: "10 seconds" },
  { value: "20", label: "20 seconds" },
  { value: "30", label: "30 seconds" },
  { value: "60", label: "60 seconds" },
  { value: "90", label: "90 seconds" },
  { value: "120", label: "120 seconds" },
];

export const maxOptions = 6;
export const letters = ["A", "B", "C", "D", "E", "F"];

// Starting settings per type (the same as the backend's)
const startingSettings = {
  poll: { multipleChoice: false, showLiveBars: true, anonymous: true },
  true_false: { points: 100, showResults: true, allowRetries: false },
  quiz: { points: 100, speedBonus: true, shuffleAnswers: false, goldenQuestion: false },
};

// Returns the starting options: True / False, or empty boxes (two for a poll, four for a quiz)
function startingOptions(type) {
  if (type === "true_false") {
    return [
      { text: "True", correct: true },
      { text: "False", correct: false },
    ];
  }
  let count = 4;
  if (type === "poll") {
    count = 2;
  }
  const options = [];
  for (let index = 0; index < count; index++) {
    options.push({ text: "", correct: false });
  }
  return options;
}

// Starting timer per type in seconds, from the designs (null = no time limit)
const startingTimer = { poll: null, true_false: 60, quiz: 20 };

// Returns { question, options, duration, settings } for the editor. An activity that was
// never saved in the editor has no options yet, so it starts from the type's defaults.
export function contentFromActivity(activity) {
  const saved = activity.configuration || {};
  const type = activity.activityType;
  if (!Array.isArray(saved.options)) {
    return {
      question: "",
      options: startingOptions(type),
      duration: startingTimer[type],
      settings: { ...startingSettings[type] },
    };
  }
  return {
    question: saved.question || "",
    options: saved.options,
    duration: activity.duration,
    settings: { ...startingSettings[type], ...saved.settings },
  };
}

// Returns the things still missing before the activity can be run (empty list = ready)
export function findMissing(type, content) {
  const missing = [];
  if (content.question.trim() === "") {
    missing.push("Write the question");
  }
  for (let index = 0; index < content.options.length; index++) {
    if (content.options[index].text.trim() === "") {
      missing.push("Fill in option " + letters[index]);
    }
  }
  if (type !== "poll") {
    let correctCount = 0;
    for (const option of content.options) {
      if (option.correct) {
        correctCount = correctCount + 1;
      }
    }
    if (correctCount === 0) {
      missing.push("Mark the correct answer");
    }
  }
  return missing;
}
