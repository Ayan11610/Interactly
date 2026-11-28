// File: server/services/liveActivities/recapRules.js
// Purpose: The rules behind the recap and the feedback badges, worked out from a session's
//          scored answers: total points per person and their ranking, the answer streak,
//          a "perfect" (correct and very fast) answer, and the two stickers:
//          "First answer" (first in the room to answer an activity) and
//          "Bounce back" (a right answer straight after a wrong one).
// Screens: QZ-06 (streak / perfect feedback), QZ-08 (recap, stickers, "Around you")

// Returns the people ranked by total points: [{ participationId, name, points, rank }]
// people are session_participants rows; everyone in the session is ranked, even with 0 points
function rankPeople(people, rows) {
  const totals = {};
  for (const person of people) {
    totals[person.id] = { participationId: person.id, name: person.display_name, points: 0 };
  }
  for (const row of rows) {
    if (totals[row.participation_id]) {
      totals[row.participation_id].points = totals[row.participation_id].points + (row.score || 0);
    }
  }
  const ranked = Object.values(totals).sort((a, b) => b.points - a.points);
  for (let index = 0; index < ranked.length; index++) {
    ranked[index].rank = index + 1;
  }
  return ranked;
}

// Returns how many right answers in a row this person has, ending with their latest answer
function countStreak(myRows) {
  let streak = 0;
  for (let index = myRows.length - 1; index >= 0; index--) {
    if (!myRows[index].is_correct) {
      break;
    }
    streak = streak + 1;
  }
  return streak;
}

// True when the answer was right and earned at least 80% of the biggest speed bonus
function isPerfect(row) {
  const settings = row.configuration.settings || {};
  if (!row.is_correct || !settings.speedBonus) {
    return false;
  }
  let base = settings.points;
  if (settings.goldenQuestion) {
    base = base * 2;
  }
  return row.score - base >= base * 0.5 * 0.8;
}

// Returns the sticker names this person earned
function findStickers(participationId, rows) {
  const stickers = [];
  const firstByActivity = {};
  for (const row of rows) {
    if (firstByActivity[row.activity_id] === undefined) {
      firstByActivity[row.activity_id] = row.participation_id;
    }
  }
  if (Object.values(firstByActivity).includes(participationId)) {
    stickers.push("First answer");
  }
  const mine = rows.filter((row) => row.participation_id === participationId);
  for (let index = 1; index < mine.length; index++) {
    if (mine[index].is_correct && !mine[index - 1].is_correct) {
      stickers.push("Bounce back");
      break;
    }
  }
  return stickers;
}

module.exports = { rankPeople, countStreak, isPerfect, findStickers };
