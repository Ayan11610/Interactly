// File: frontend/app/(participant)/live/_live/connectionScreens.js
// Purpose: The words of the two phone screens shown when the live connection goes wrong:
//          Socket.IO gave up after 5 tries, or the activity could not be reloaded after a
//          change. Both use the shared JoinProblem screen.
// Source: docs/design/screens/ERR-23.html, ERR-24.html
// Screens: ERR-23 Reconnection Failed, ERR-24 Session Synchronization Failed

// ERR-23: retry starts a fresh try, leave goes back to the join page
export function reconnectFailedScreen(retry, leave) {
  return {
    screenId: "ERR-23",
    drawing: "unplugged",
    title: "We couldn't reconnect",
    text: "We tried 5 times. Check your Wi-Fi or switch to mobile data.",
    primary: { label: "Retry now", onClick: retry },
    secondary: { label: "Leave session", onClick: leave },
  };
}

// ERR-24: reload loads the activity again, leave goes back to the join page
export function outOfSyncScreen(reload, leave) {
  return {
    screenId: "ERR-24",
    drawing: "cable",
    title: "Your screen is out of sync",
    text: "Reload to catch up with the live session.",
    primary: { label: "Reload session", onClick: reload },
    secondary: { label: "Leave session", onClick: leave },
  };
}
