// File: server/controllers/activities/deleteActivity.js
// Purpose: Deletes an activity and removes it from every presentation.
// Screens: IS-23 (Activity Deletion Confirmation)

const deleteActivity = require("../../services/activities/deleteActivity");

// DELETE /api/activities/:id -> 204
async function deleteActivityController(req, res, next) {
  try {
    await deleteActivity(req.user.id, req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = deleteActivityController;
