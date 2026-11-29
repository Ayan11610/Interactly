// File: frontend/components/feedback/JoinProblem/problemScreens.js
// Purpose: The words of each "can't get in" screen, picked by the reason the backend sends.
//          Texts come from the designs; where the design's case does not exist in phase 1
//          (university accounts, report recaps) the wording fits what really happened.
//          actions: retry() tries the same code again, reset() goes back to the code form.
// Screens: SM-19, SM-21, SM-22, SM-23, SM-24, SM-25, ERR-25

import { formatClock } from "@/utils/sessionFormat";

const home = { label: "Go home", href: "/" };

// Returns the screen for a refused join. reason and details come from the backend.
export function problemScreen(reason, details, actions) {
  const another = { label: "Enter another code", onClick: actions.reset };

  if (reason === "not_found") {
    return {
      screenId: "SM-19",
      title: "We can't find that session",
      text: "It may have been deleted or the link is wrong.",
      primary: { label: "Enter a code", onClick: actions.reset },
      secondary: home,
    };
  }
  if (reason === "not_started") {
    return {
      screenId: "SM-21",
      title: "This session is not open yet",
      text: "The host has not started it. Try again a little before class.",
      primary: { label: "Try again", onClick: actions.retry },
      secondary: home,
    };
  }
  if (reason === "expired") {
    return {
      screenId: "SM-22",
      title: "This session has expired",
      text: "Session links stay open for 7 days after class.",
      primary: another,
      secondary: home,
    };
  }
  if (reason === "full") {
    return {
      screenId: "SM-23",
      title: "This session is full",
      text: "It has reached its limit of " + details.limit + " people.",
      handNote: "popular class!",
      primary: { label: "Try again later", onClick: actions.retry },
      secondary: home,
    };
  }
  if (reason === "blocked") {
    return {
      screenId: "SM-24",
      title: "You can't join this session",
      text: "The host removed you from this session.",
      primary: another,
      secondary: home,
    };
  }
  if (reason === "ended") {
    return {
      screenId: "SM-25",
      title: "This session already ended",
      text: "It finished at " + formatClock(details.endTime) + ". Your answers were saved.",
      primary: { label: "See your recap", disabled: true },
      secondary: home,
    };
  }
  // An instructor account (403 without a reason)
  return {
    screenId: "SM-24",
    title: "This session is for participants",
    text: "Log in with a participant account, or log out to join as a guest.",
    primary: { label: "Log in", href: "/student/login?next=/join" },
    secondary: another,
  };
}

// SM-17: shown in the lobby when the host ends the session; sessionId opens the recap (QZ-08)
export function endedScreen(title, sessionId) {
  return {
    screenId: "SM-17",
    title: "This session has ended",
    text: "Thanks for taking part in " + title + ".",
    handNote: "see you next lecture",
    primary: { label: "See your recap", href: "/live/" + sessionId + "/recap" },
    secondary: home,
  };
}

// ERR-25: the join failed for another reason (server down, no connection)
export function joinFailedScreen(actions) {
  return {
    screenId: "ERR-25",
    drawing: "cross",
    title: "We couldn't join you to that session",
    text: "The host may have closed joining, or the connection dropped. Check with them.",
    primary: { label: "Try again", onClick: actions.retry },
    secondary: home,
  };
}
