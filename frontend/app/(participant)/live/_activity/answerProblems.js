// File: frontend/app/(participant)/live/_activity/answerProblems.js
// Purpose: The words and button of the message under the answer tiles when an answer is
//          refused or does not arrive, picked by the reason the backend sends.
// Source: docs/design/screens/ERR-38.html, ERR-39.html, ERR-40.html
// Screens: ERR-38 Activity Submission Failed, ERR-39 Duplicate Submission,
//          ERR-40 Activity No Longer Available

// err is the error thrown by submitAnswer. button: "resend" sends the pick again,
// "reload" reloads the activity (which then shows the answer or the results).
export function answerProblem(err) {
  if (err.reason === "already_answered") {
    return { title: "You already answered this", text: "Only your first answer counts.", buttonText: "See my answer", button: "reload" };
  }
  if (err.reason === "closed") {
    return {
      title: "This activity is no longer available",
      text: "The host closed it before you sent your answer.",
      buttonText: "Back to session",
      button: "reload",
    };
  }
  let text = "Check your connection. We kept your pick.";
  if (err.status === 400) {
    text = err.message;
  }
  return { title: "Your answer did not send", text: text, buttonText: "Send again", button: "resend" };
}
