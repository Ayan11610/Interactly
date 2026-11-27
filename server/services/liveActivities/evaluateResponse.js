// File: server/services/liveActivities/evaluateResponse.js
// Purpose: The rule-based check of one answer (no AI): a True / False or Quiz answer is
//          correct when the picked options are exactly the correct ones. Score: the points
//          setting (doubled for a golden question), plus up to half again for answering fast
//          when the quiz's speed bonus is on. Polls have no right answer, so no score.
// Screens: QZ-06 (feedback states), TF-08, QZ-08
// Diagram: class diagram (ActivityResponse.evaluateResponse()), sequence 5.5.4

const { findDeadline } = require("./runRules");

// Returns true when picked (option numbers) are exactly the correct options
function isExactlyCorrect(options, picked) {
  for (let index = 0; index < options.length; index++) {
    const wasPicked = picked.includes(index);
    if (wasPicked !== options[index].correct) {
      return false;
    }
  }
  return true;
}

// Returns the speed bonus: up to half the points, shrinking as time runs out
function speedBonus(points, control, now) {
  const deadline = findDeadline(control);
  if (!deadline) {
    return 0;
  }
  const total = control.time_limit * 1000;
  const left = Math.max(0, deadline.getTime() - now.getTime());
  return Math.round(points * 0.5 * (left / total));
}

// Returns { isCorrect, score } (both null for a poll)
function evaluateResponse(activity, picked, control, now) {
  if (activity.activity_type === "poll") {
    return { isCorrect: null, score: null };
  }
  const config = activity.configuration;
  const isCorrect = isExactlyCorrect(config.options, picked);
  if (!isCorrect) {
    return { isCorrect: false, score: 0 };
  }

  let points = config.settings.points;
  if (config.settings.goldenQuestion) {
    points = points * 2;
  }
  let score = points;
  if (config.settings.speedBonus) {
    score = score + speedBonus(points, control, now);
  }
  return { isCorrect: true, score: score };
}

module.exports = evaluateResponse;
