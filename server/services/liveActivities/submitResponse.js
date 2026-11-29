// File: server/services/liveActivities/submitResponse.js
// Purpose: Saves a participant's answer to the running activity: answers must still be open,
//          the picked options must exist (one pick, or several for a poll that allows it), and
//          each person answers once (a True / False activity may allow retries). The answer is
//          checked by rules straight away and the result is kept for when the activity closes.
// Screens: POL-05 / POL-06, TF-05 / TF-06, QZ-05 / QZ-06, ERR-39 (already answered),
//          ERR-40 (closed before the answer arrived)
// Diagram: class diagram (ActivityResponse.submitResponse(), validateResponse(),
//          checkResponseFormat()), sequences 5.5.4 and 5.5.5 (<<Response Recorded>>)

const saveActivityResponse = require("../../queries/activityResponses/saveActivityResponse");
const findMyResponse = require("../../queries/activityResponses/findMyResponse");
const makeError = require("../../utils/makeError");
const makeReasonError = require("../../utils/makeReasonError");
const findMyRun = require("./findMyRun");
const evaluateResponse = require("./evaluateResponse");
const { isTakingAnswers } = require("./runRules");

// Returns the picked option numbers, or throws 400 if they are not a valid pick
function checkChoices(activity, choices) {
  const config = activity.configuration;
  if (!Array.isArray(choices) || choices.length === 0) {
    throw makeError(400, "Please pick an answer");
  }
  const several = activity.activity_type === "poll" && config.settings.multipleChoice;
  if (!several && choices.length > 1) {
    throw makeError(400, "Please pick one answer");
  }
  const picked = [];
  for (const choice of choices) {
    if (!Number.isInteger(choice) || choice < 0 || choice >= config.options.length || picked.includes(choice)) {
      throw makeError(400, "Please pick one of the answers shown");
    }
    picked.push(choice);
  }
  return picked;
}

// body = { choices: [option numbers] }. Returns { sessionId, choices, livePoll } once saved;
// livePoll is true when the phones show live poll bars (so they are told about the new vote).
async function submitResponse(profile, idFromUrl, body) {
  const my = await findMyRun(profile, idFromUrl);
  const now = new Date();
  if (!my.run || !isTakingAnswers(my.run.control, now)) {
    throw makeReasonError(409, "Answers are closed for this activity", "closed");
  }
  const activity = my.run.activity;
  const picked = checkChoices(activity, body.choices);

  const earlier = await findMyResponse(my.participant.id, activity.id);
  const retries = activity.activity_type === "true_false" && activity.configuration.settings.allowRetries;
  if (earlier && !retries) {
    throw makeReasonError(409, "You already answered", "already_answered");
  }

  const result = evaluateResponse(activity, picked, my.run.control, now);
  await saveActivityResponse({
    participationId: my.participant.id,
    activityId: activity.id,
    responseData: picked,
    isCorrect: result.isCorrect,
    score: result.score,
  });
  const livePoll = activity.activity_type === "poll" && activity.configuration.settings.showLiveBars;
  return { sessionId: my.session.id, choices: picked, livePoll: livePoll };
}

module.exports = submitResponse;
