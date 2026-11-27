// File: server/controllers/activities/createActivity.js
// Purpose: Adds a new activity to the logged-in instructor's activity bank.
// Screens: IS-12 (Create Activity)

const createActivity = require("../../services/activities/createActivity");

// POST /api/activities { title, activityType, conceptTags? } -> 201 { activity }
async function createActivityController(req, res, next) {
  try {
    const activity = await createActivity(req.user.id, req.body || {});
    res.status(201).json({ activity: activity });
  } catch (err) {
    next(err);
  }
}

module.exports = createActivityController;
