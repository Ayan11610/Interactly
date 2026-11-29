// File: server/services/liveActivities/runRules.js
// Purpose: The small rules of a running activity in one place: the 5-second "get ready"
//          countdown before answers open, when time runs out, whether answers are still
//          taken, and what an activity still needs before it can be run.
// Screens: CAS-02, POL-05, TF-05, QZ-05, LC-01
// Diagram: class diagram (SessionControl.timeLimit, startedAt; Activity.validateActivity())

// Seconds between "Start activity" and answers opening (CAS-02 countdown)
const countdownSeconds = 5;

// Extra seconds allowed for answers sent just as the timer ends (slow phone networks)
const graceSeconds = 2;

// Returns the moment answers close, or null when there is no time limit
function findDeadline(control) {
  if (!control || control.time_limit === null || !control.started_at) {
    return null;
  }
  return new Date(new Date(control.started_at).getTime() + control.time_limit * 1000);
}

// True when the activity is live, the countdown is over and time has not run out
function isTakingAnswers(control, now) {
  if (!control || control.activity_status !== "live") {
    return false;
  }
  if (now < new Date(control.started_at)) {
    return false;
  }
  const deadline = findDeadline(control);
  if (deadline && now.getTime() > deadline.getTime() + graceSeconds * 1000) {
    return false;
  }
  return true;
}

// Returns the things the activity still needs (empty list = ready to run)
function findMissing(activity) {
  const config = activity.configuration || {};
  const missing = [];
  if (!config.question) {
    missing.push("the question");
  }
  const options = config.options || [];
  let correctCount = 0;
  for (let index = 0; index < options.length; index++) {
    const option = options[index];
    if (!option.text) {
      missing.push("the text of option " + String.fromCharCode(65 + index));
    }
    if (option.correct) {
      correctCount = correctCount + 1;
    }
  }
  if (options.length < 2) {
    missing.push("at least two options");
  }
  if (activity.activity_type !== "poll" && correctCount === 0) {
    missing.push("the correct answer");
  }
  return missing;
}

module.exports = { countdownSeconds, findDeadline, isTakingAnswers, findMissing };
