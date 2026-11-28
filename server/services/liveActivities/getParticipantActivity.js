// File: server/services/liveActivities/getParticipantActivity.js
// Purpose: What a participant's phone shows for the activity on screen. While it is live the
//          answer key stays hidden (live poll bars only if the poll allows it); once closed,
//          the correct answers, the class's votes and their own result are shown (a True /
//          False activity can keep results hidden with "Show results to students" off).
// Screens: CAS-02, POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08
// Diagram: sequence 5.5.5 (viewActivity(activityId) -> activityDetails), 5.5.4 (feedback, score)
// Feedback extras: streak (right answers in a row) and perfect (right and very fast), QZ-06.

const findMyResponse = require("../../queries/activityResponses/findMyResponse");
const findResponsesForRun = require("../../queries/activityResponses/findResponsesForRun");
const findSessionResponses = require("../../queries/activityResponses/findSessionResponses");
const { countStreak, isPerfect } = require("./recapRules");
const findMyRun = require("./findMyRun");
const summarizeResponses = require("./summarizeResponses");
const { formatControl, formatRunActivity } = require("./formatRun");

// True when this participant may see the answer key and the class's votes now
// (a locked activity keeps them hidden until the host shows the results)
function canSeeResults(activity, control) {
  const settings = activity.configuration.settings;
  if (control.status === "closed" && !control.visibility) {
    return false;
  }
  if (control.status === "live") {
    return activity.activity_type === "poll" && settings.showLiveBars;
  }
  if (activity.activity_type === "true_false") {
    return settings.showResults;
  }
  return true;
}

// Returns { activity, control, myAnswer, results, serverNow }; activity is null when nothing runs
async function getParticipantActivity(profile, idFromUrl) {
  const my = await findMyRun(profile, idFromUrl);
  const control = my.run ? formatControl(my.run.control) : formatControl(null);
  if (!my.run || control.status === "idle") {
    return { activity: null, control: control, myAnswer: null, results: null, serverNow: new Date() };
  }

  const activity = my.run.activity;
  const showResults = canSeeResults(activity, control);
  const closedAndShown = control.status === "closed" && showResults;

  let myAnswer = null;
  const mine = await findMyResponse(my.participant.id, activity.id);
  if (mine) {
    myAnswer = { choices: mine.response_data, isCorrect: null, score: null };
    if (closedAndShown) {
      myAnswer.isCorrect = mine.is_correct;
      myAnswer.score = mine.score;
      if (activity.activity_type !== "poll") {
        const allRows = await findSessionResponses(my.session.id);
        const myRows = allRows.filter((row) => row.participation_id === my.participant.id);
        myAnswer.streak = countStreak(myRows);
        myAnswer.perfect = isPerfect({ ...mine, configuration: activity.configuration });
      }
    }
  }

  let results = null;
  if (showResults) {
    const rows = await findResponsesForRun(my.session.id, activity.id);
    const summary = summarizeResponses(activity, rows, my.run.control);
    results = { answered: summary.answered, counts: summary.counts };
  }

  return {
    activity: formatRunActivity(activity, closedAndShown),
    control: control,
    myAnswer: myAnswer,
    results: results,
    serverNow: new Date(),
  };
}

module.exports = getParticipantActivity;
