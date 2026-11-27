// File: server/controllers/activities/getActivity.js
// Purpose: Sends one activity.
// Screens: IS-23 (Activity Deletion Confirmation)

const getActivity = require("../../services/activities/getActivity");

// GET /api/activities/:id -> 200 { activity }
async function getActivityController(req, res, next) {
  try {
    const activity = await getActivity(req.user.id, req.params.id);
    res.json({ activity: activity });
  } catch (err) {
    next(err);
  }
}

module.exports = getActivityController;
