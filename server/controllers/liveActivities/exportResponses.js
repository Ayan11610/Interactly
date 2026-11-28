// File: server/controllers/liveActivities/exportResponses.js
// Purpose: Sends the answers to the activity on screen as a CSV file download.
// Screens: POL-07, TF-07, QZ-07 ("Export")

const exportResponses = require("../../services/liveActivities/exportResponses");

// GET /api/sessions/:id/activity/export -> 200 text/csv
async function exportResponsesController(req, res, next) {
  try {
    const file = await exportResponses(req.user.id, req.params.id);
    res.set("Content-Type", "text/csv; charset=utf-8");
    res.set("Content-Disposition", 'attachment; filename="' + file.fileName + '"');
    res.send(file.csv);
  } catch (err) {
    next(err);
  }
}

module.exports = exportResponsesController;
