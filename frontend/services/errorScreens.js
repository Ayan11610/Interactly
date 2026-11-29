// File: frontend/services/errorScreens.js
// Purpose: Picks the words and drawing of an error from what went wrong: no internet, the
//          server could not be reached, or the HTTP status the backend answered with.
//          Returns null when the page's own "didn't load" words (ERR-08) fit better.
// Source: docs/design/screens/ERR-03.html to ERR-05.html, ERR-09, ERR-10, ERR-21, ERR-29
// Screens: ERR-03, ERR-04, ERR-05, ERR-09, ERR-10, ERR-21, ERR-29

// status is the HTTP status, or 0 when no answer came back at all
export function errorScreenFor(status) {
  if (status === 0) {
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return {
        screenId: "ERR-21",
        drawing: "unplugged",
        title: "You're offline",
        text: "Check your Wi-Fi, then try again. Anything you typed is still here.",
        canRetry: true,
      };
    }
    return {
      screenId: "ERR-29",
      drawing: "plug",
      title: "We can't reach our servers",
      text: "This is probably on our side. Try again in a moment.",
      canRetry: true,
    };
  }
  if (status === 404) {
    return {
      screenId: "ERR-09",
      drawing: "magnifier",
      title: "We can't find that",
      text: "It may have been deleted or moved.",
      canRetry: false,
    };
  }
  if (status === 403) {
    return {
      screenId: "ERR-10",
      drawing: "padlock",
      title: "You can't do that here",
      text: "Only the owner can open or change this.",
      canRetry: false,
    };
  }
  if (status === 502) {
    return {
      screenId: "ERR-04",
      drawing: "plug",
      title: "Our servers are not talking to each other",
      text: "Error 502. This is usually fixed within a few minutes.",
      canRetry: true,
    };
  }
  if (status === 503) {
    return {
      screenId: "ERR-05",
      drawing: "wrench",
      title: "Interactly is down for maintenance",
      text: "We will be back soon. Please try again in a little while.",
      canRetry: true,
    };
  }
  if (status >= 500) {
    return {
      screenId: "ERR-03",
      drawing: "plug",
      title: "Something broke on our side. We're on it.",
      text: "Error " + status + ". Your work up to the last save is safe.",
      canRetry: true,
    };
  }
  return null;
}
