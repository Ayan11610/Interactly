// File: server/services/activities/validateActivityContent.js
// Purpose: Checks what an activity editor sends: the question, the answer options (with which
//          ones are correct), the timer and the settings. Unfinished drafts are allowed (an
//          empty question or option), so the editor can save while the instructor types;
//          only the shape and lengths are checked here.
// Screens: POL-02, TF-02, QZ-02 (editors), POL-01, TF-01, QZ-01 (Settings panel)
// Diagram: class diagram (Activity.validateActivity()), sequence 5.5.7

const config = require("../../config/activitySettings");
const cleanText = require("../../utils/cleanText");
const makeError = require("../../utils/makeError");

const maxQuestionLength = 200;
const maxOptionLength = 80;

// Returns the options as [{ text, correct }]. Polls have no correct answer; a True / False
// question always has the options True and False.
function checkOptions(type, options) {
  if (!Array.isArray(options)) {
    throw makeError(400, "Options must be a list");
  }
  if (type === "true_false" && options.length !== 2) {
    throw makeError(400, "A True / False question has exactly two options");
  }
  if (options.length < config.minOptions || options.length > config.maxOptions) {
    throw makeError(400, "A question needs " + config.minOptions + " to " + config.maxOptions + " options");
  }

  const checked = [];
  for (let index = 0; index < options.length; index++) {
    const option = options[index] || {};
    let text = cleanText(option.text || "", "Each option", maxOptionLength) || "";
    if (type === "true_false") {
      text = config.trueFalseOptions[index];
    }
    checked.push({ text: text, correct: type !== "poll" && option.correct === true });
  }
  return checked;
}

// Returns the type's settings: each one sent must be the right kind, the rest keep their default
function checkSettings(type, settings) {
  const defaults = config.settingsByType[type];
  const checked = { ...defaults };
  const sent = settings || {};
  for (const name of Object.keys(defaults)) {
    if (sent[name] === undefined) {
      continue;
    }
    if (name === "points") {
      if (!config.pointChoices.includes(sent.points)) {
        throw makeError(400, "Points must be one of " + config.pointChoices.join(", "));
      }
    } else if (typeof sent[name] !== "boolean") {
      throw makeError(400, "Setting " + name + " must be on or off");
    }
    checked[name] = sent[name];
  }
  return checked;
}

// body: { question, options, duration, settings }; type is the activity's type.
// Returns { configuration: { question, options, settings }, duration } ready to save.
function validateActivityContent(type, body) {
  const question = cleanText(body.question || "", "The question", maxQuestionLength) || "";
  const options = checkOptions(type, body.options);

  let duration = null;
  if (body.duration !== undefined) {
    duration = body.duration;
  }
  if (!config.timerChoices.includes(duration)) {
    throw makeError(400, "Please choose one of the timer lengths");
  }

  const settings = checkSettings(type, body.settings);
  return { configuration: { question: question, options: options, settings: settings }, duration: duration };
}

module.exports = validateActivityContent;
