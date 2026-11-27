// File: server/config/activitySettings.js
// Purpose: What each activity type's editor can set, in one place: the settings with their
//          starting values, the allowed timer lengths and points, and how many options a
//          question can have. The editors' Settings panels follow the designs.
// Screens: POL-01 / POL-02 (Poll), TF-01 / TF-02 (True / False), QZ-01 / QZ-02 (Quiz)
// Diagram: class diagram (Activity.duration, Activity.configuration)

// Settings per type, with their starting values (all on / off switches except points)
const settingsByType = {
  poll: { multipleChoice: false, showLiveBars: true, anonymous: true },
  true_false: { points: 100, showResults: true, allowRetries: false },
  quiz: { points: 100, speedBonus: true, shuffleAnswers: false, goldenQuestion: false },
};

// Timer choices in seconds (null = no time limit)
const timerChoices = [null, 10, 20, 30, 60, 90, 120];

// Points for a correct answer
const pointChoices = [50, 100, 200];

// How many answer options a poll or quiz question can have
const minOptions = 2;
const maxOptions = 6;

// The fixed options of a True / False question
const trueFalseOptions = ["True", "False"];

module.exports = { settingsByType, timerChoices, pointChoices, minOptions, maxOptions, trueFalseOptions };
