// File: server/controllers/activities/saveActivityContent.js
// Purpose: Saves what the activity editor sends and returns the updated activity.
// Screens: POL-01, POL-02, TF-01, TF-02, QZ-01, QZ-02

const saveActivityContent = require("../../services/activities/saveActivityContent");

// PUT /api/activities/:id/content { question, options, duration, settings } -> 200 { activity }
async function saveActivityContentController(req, res, next) {
  try {
    const activity = await saveActivityContent(req.user.id, req.params.id, req.body || {});
    res.json({ activity: activity });
  } catch (err) {
    next(err);
  }
}

module.exports = saveActivityContentController;
