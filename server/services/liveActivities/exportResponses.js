// File: server/services/liveActivities/exportResponses.js
// Purpose: Builds a CSV file (opens in Excel / Google Sheets) of every answer to the activity
//          on screen: name, answer, correct, score and seconds to answer. Names are hidden for
//          an anonymous poll.
// Screens: POL-07, TF-07, QZ-07 ("Export")
// Diagram: class diagram (Activity.getResponses(): List<ActivityResponse>)

const findResponsesForRun = require("../../queries/activityResponses/findResponsesForRun");
const findOwnSession = require("../sessions/findOwnSession");
const makeError = require("../../utils/makeError");
const findRunningActivity = require("./findRunningActivity");

const letters = ["A", "B", "C", "D", "E", "F"];

// Puts a value in quotes and doubles any quotes inside, as CSV needs
function csvCell(value) {
  let text = "";
  if (value !== null && value !== undefined) {
    text = String(value);
  }
  return '"' + text.replace(/"/g, '""') + '"';
}

// Returns "Yes" / "No", or "" for polls
function yesNo(value) {
  if (value === null) {
    return "";
  }
  return value ? "Yes" : "No";
}

// Returns { fileName, csv }, or throws 400 when the slide on screen is not an activity
async function exportResponses(instructorId, idFromUrl) {
  const session = await findOwnSession(instructorId, idFromUrl);
  const run = await findRunningActivity({ ...session, instructor_id: instructorId });
  if (!run) {
    throw makeError(400, "The slide on screen is not an activity");
  }
  const activity = run.activity;
  const options = activity.configuration.options || [];
  const anonymous = activity.activity_type === "poll" && activity.configuration.settings.anonymous;
  const rows = await findResponsesForRun(session.id, activity.id);

  const lines = [["Name", "Answer", "Correct", "Score", "Seconds to answer"].map(csvCell).join(",")];
  for (const row of rows) {
    const answers = [];
    for (const index of row.response_data) {
      answers.push(letters[index] + " " + options[index].text);
    }
    let seconds = "";
    if (run.control && run.control.started_at) {
      seconds = Math.max(0, Math.round((new Date(row.submitted_at) - new Date(run.control.started_at)) / 1000));
    }
    const name = anonymous ? "Someone" : row.display_name;
    lines.push([name, answers.join("; "), yesNo(row.is_correct), row.score, seconds].map(csvCell).join(","));
  }
  return { fileName: "activity-" + activity.id + "-results.csv", csv: lines.join("\n") + "\n" };
}

module.exports = exportResponses;
