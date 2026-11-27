// File: server/controllers/activities/listActivities.js
// Purpose: Sends the logged-in instructor's activity bank.
// Screens: IS-01, IS-10 (Activity Bank), IS-11 (Activity Library)

const getActivities = require("../../services/activities/getActivities");

// GET /api/activities?type=poll|true_false|quiz -> 200 { activities }
async function listActivities(req, res, next) {
  try {
    const activities = await getActivities(req.user.id, req.query.type);
    res.json({ activities: activities });
  } catch (err) {
    next(err);
  }
}

module.exports = listActivities;
