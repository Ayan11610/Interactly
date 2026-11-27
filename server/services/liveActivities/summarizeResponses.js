// File: server/services/liveActivities/summarizeResponses.js
// Purpose: Counts the answers to a running activity: how many answered, votes per option,
//          how many were correct, the average time to answer, and the latest answers (names
//          hidden when an anonymous poll asks for it).
// Screens: POL-04, POL-07, TF-04, TF-07, QZ-04, QZ-07, LC-02
// Diagram: class diagram (LiveSession.monitorParticipation(), ResponseVisualization)

const latestShown = 5;

// activity is the activities row; rows come from findResponsesForRun; control gives startedAt
function summarizeResponses(activity, rows, control) {
  const options = activity.configuration.options || [];
  const counts = [];
  for (let index = 0; index < options.length; index++) {
    counts.push(0);
  }

  let correctCount = 0;
  let totalSeconds = 0;
  for (const row of rows) {
    for (const picked of row.response_data) {
      if (picked >= 0 && picked < counts.length) {
        counts[picked] = counts[picked] + 1;
      }
    }
    if (row.is_correct) {
      correctCount = correctCount + 1;
    }
    if (control && control.started_at) {
      totalSeconds = totalSeconds + (new Date(row.submitted_at) - new Date(control.started_at)) / 1000;
    }
  }

  const anonymous = activity.activity_type === "poll" && activity.configuration.settings.anonymous;
  const latest = [];
  for (const row of rows.slice(0, latestShown)) {
    latest.push({ name: anonymous ? "Someone" : row.display_name, submittedAt: row.submitted_at });
  }

  let averageSeconds = null;
  if (rows.length > 0) {
    averageSeconds = Math.max(0, Math.round(totalSeconds / rows.length));
  }
  return { answered: rows.length, counts: counts, correctCount: correctCount, averageSeconds: averageSeconds, latest: latest };
}

module.exports = summarizeResponses;
