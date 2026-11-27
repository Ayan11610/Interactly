// File: server/controllers/activities/updateActivity.js
// Purpose: Saves an activity's name and tags.
// Screens: IS-10, IS-11 (Activity Bank / Library)

const updateActivity = require("../../services/activities/updateActivity");

// PATCH /api/activities/:id { title?, conceptTags? } -> 200 { activity }
async function updateActivityController(req, res, next) {
  try {
    const activity = await updateActivity(req.user.id, req.params.id, req.body || {});
    res.json({ activity: activity });
  } catch (err) {
    next(err);
  }
}

module.exports = updateActivityController;
