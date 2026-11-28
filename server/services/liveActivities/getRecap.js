// File: server/services/liveActivities/getRecap.js
// Purpose: A participant's recap of the session's True / False and Quiz activities: how many
//          they got right, their points, rank and accuracy, their stickers, each of their
//          answers, and the people ranked just above and below them ("Around you").
// Screens: QZ-08 Participant quiz results (also SM-17 "See your recap")
// Diagram: class diagram (ActivityResponse.getResponseDetails()), sequence 5.5.4 (feedback, score)

const findSessionResponses = require("../../queries/activityResponses/findSessionResponses");
const findParticipantsBySession = require("../../queries/sessionParticipants/findParticipantsBySession");
const formatLobbySession = require("../join/formatLobbySession");
const { findSessionForLobby } = require("../../queries/liveSessions/findSessionForJoining");
const findParticipantByUser = require("../../queries/sessionParticipants/findParticipantByUser");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");
const { rankPeople, findStickers } = require("./recapRules");

const letters = ["A", "B", "C", "D", "E", "F"];

// Returns "B · Queue" for the picked options
function answerText(row) {
  const parts = [];
  for (const index of row.response_data) {
    parts.push(letters[index] + " · " + row.configuration.options[index].text);
  }
  return parts.join(", ");
}

// Returns the session and the participant's row; the recap also works after the session
// ended (everyone is then "left"), but not for people removed or still waiting
async function findMyPlace(profile, idFromUrl) {
  const sessionId = parseId(idFromUrl, "Session");
  const session = await findSessionForLobby(sessionId);
  const participant = session ? await findParticipantByUser(sessionId, profile.id) : null;
  if (!participant) {
    throw makeError(404, "You have not joined this session");
  }
  if (participant.connection_status === "waiting" || participant.connection_status === "removed") {
    throw makeError(403, "The host has not let you in");
  }
  return { session: session, participant: participant };
}

// Returns { session, correct, answered, points, rank, peopleCount, accuracy, stickers, answers, around }
async function getRecap(profile, idFromUrl) {
  const my = await findMyPlace(profile, idFromUrl);
  const rows = await findSessionResponses(my.session.id);
  const people = (await findParticipantsBySession(my.session.id)).filter((person) => person.connection_status !== "waiting");
  const ranked = rankPeople(people, rows);
  const myId = my.participant.id;

  const answers = [];
  let correct = 0;
  for (const row of rows) {
    if (row.participation_id === myId) {
      answers.push({ question: row.configuration.question, answer: answerText(row), isCorrect: row.is_correct, score: row.score });
      if (row.is_correct) {
        correct = correct + 1;
      }
    }
  }

  let me = { rank: ranked.length, points: 0 };
  let place = 0;
  for (let index = 0; index < ranked.length; index++) {
    if (ranked[index].participationId === myId) {
      me = ranked[index];
      place = index;
    }
  }

  return {
    session: formatLobbySession(my.session),
    correct: correct,
    answered: answers.length,
    points: me.points,
    rank: me.rank,
    peopleCount: ranked.length,
    accuracy: answers.length > 0 ? Math.round((correct / answers.length) * 100) : 0,
    stickers: findStickers(myId, rows),
    answers: answers,
    around: ranked.slice(Math.max(0, place - 2), place + 3).map((person) => ({
      rank: person.rank,
      name: person.name,
      points: person.points,
      isMe: person.participationId === myId,
    })),
  };
}

module.exports = getRecap;
