// File: frontend/app/(participant)/live/_live/lobbyWords.js
// Purpose: The big line and the sentence under it in the lobby, for each state.
// Source: docs/design/screens/SM-14.html ("You're in" / "Waiting for the host ...")
// Screens: SM-14 Session Lobby, SM-15 Waiting for Session to Start (waiting room)

// Returns { title, text } for the person's status and the session's status
export function lobbyWords(myStatus, sessionStatus) {
  if (myStatus === "waiting") {
    return { title: "Almost there", text: "Waiting for the host to let you in." };
  }
  if (sessionStatus === "paused") {
    return { title: "Paused", text: "The host paused the session. Stay here, it will carry on soon." };
  }
  return { title: "You’re in", text: "Waiting for the host to start the first activity." };
}
