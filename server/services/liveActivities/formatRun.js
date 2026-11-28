// File: server/services/liveActivities/formatRun.js
// Purpose: Turns a running activity (activities row + session_controls row) into what the
//          frontend gets. The correct answers are only included when the caller allows it
//          (always for the host; for participants only after the activity closes).
// Screens: LC-01, LC-02, POL-04 to POL-08, TF-04 to TF-08, QZ-04 to QZ-08

// Returns { status, timeLimit, startedAt, visibility }; no control row means nothing started.
// visibility false = locked: answers stopped, results not shown to the room yet.
function formatControl(control) {
  if (!control) {
    return { status: "idle", timeLimit: null, startedAt: null, visibility: true };
  }
  return {
    status: control.activity_status,
    timeLimit: control.time_limit,
    startedAt: control.started_at,
    visibility: control.visibility,
  };
}

// Returns { id, title, activityType, question, options: [{ text, correct? }], settings }
function formatRunActivity(activity, showCorrect) {
  const config = activity.configuration;
  const options = [];
  for (const option of config.options || []) {
    if (showCorrect) {
      options.push({ text: option.text, correct: option.correct });
    } else {
      options.push({ text: option.text });
    }
  }
  return {
    id: activity.id,
    title: activity.title,
    activityType: activity.activity_type,
    question: config.question || "",
    options: options,
    settings: config.settings || {},
  };
}

module.exports = { formatControl, formatRunActivity };
