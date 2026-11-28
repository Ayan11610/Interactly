// File: server/queries/dashboard/countParticipation.js
// Purpose: SQL for three dashboard numbers of one instructor, over all their sessions:
//          participants = people let into their sessions (not still waiting);
//          activitiesRun = activities that got answers in a session (one per session and activity);
//          responseRate = for those runs, the average share of the session's people who answered.
// Screens: GEN-01 (Instructor Main Dashboard, stat cards)
// Diagram: class diagram (LiveSession.monitorParticipation(), Activity.getResponses())

const db = require("../../config/db");

// Returns { participants, activitiesRun, responseRate } (all whole numbers)
async function countParticipation(instructorId) {
  const people = await db.query(
    `SELECT COUNT(DISTINCT sp.user_id)::int AS participants
     FROM session_participants sp
     JOIN live_sessions s ON s.id = sp.session_id
     WHERE s.instructor_id = $1 AND sp.connection_status <> 'waiting'`,
    [instructorId]
  );

  const runs = await db.query(
    `WITH runs AS (
       SELECT sp.session_id, r.activity_id, COUNT(*) AS answered
       FROM activity_responses r
       JOIN session_participants sp ON sp.id = r.participation_id
       JOIN live_sessions s ON s.id = sp.session_id
       WHERE s.instructor_id = $1
       GROUP BY sp.session_id, r.activity_id
     ),
     sizes AS (
       SELECT session_id, COUNT(*) AS people
       FROM session_participants
       WHERE connection_status <> 'waiting'
       GROUP BY session_id
     )
     SELECT COUNT(*)::int AS activities_run,
            COALESCE(ROUND(AVG(100.0 * runs.answered / sizes.people)), 0)::int AS response_rate
     FROM runs JOIN sizes ON sizes.session_id = runs.session_id`,
    [instructorId]
  );

  return {
    participants: people.rows[0].participants,
    activitiesRun: runs.rows[0].activities_run,
    responseRate: runs.rows[0].response_rate,
  };
}

module.exports = countParticipation;
