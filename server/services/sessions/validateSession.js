// File: server/services/sessions/validateSession.js
// Purpose: Checks what the instructor chose for a session: one of their own presentations,
//          a start date and time, the access mode and the waiting room switch.
// Screens: SM-02 (Create Session), SM-03 (Edit Session Details)
// Diagram: class diagram (UserAccessSetting.checkAccessMode())

const findPresentationById = require("../../queries/presentations/findPresentationById");
const makeError = require("../../utils/makeError");

const accessModes = ["code", "code_names"];

// Returns { presentationId, startTime, accessMode, requiresApproval } ready to save.
// existing is the current session when editing (fields left out keep their value), or null.
async function validateSession(instructorId, body, existing) {
  const fields = { presentationId: null, startTime: null, accessMode: "code", requiresApproval: false };
  if (existing) {
    fields.presentationId = existing.presentation_id;
    fields.startTime = existing.start_time;
    fields.accessMode = existing.access_mode;
    fields.requiresApproval = existing.requires_approval;
  }

  if (body.presentationId !== undefined || !existing) {
    if (!Number.isInteger(body.presentationId)) {
      throw makeError(400, "Please choose one of your presentations");
    }
    const presentation = await findPresentationById(body.presentationId, instructorId);
    if (!presentation) {
      throw makeError(400, "Please choose one of your presentations");
    }
    fields.presentationId = presentation.id;
  }

  if (body.startTime !== undefined || !existing) {
    const startTime = new Date(body.startTime);
    if (typeof body.startTime !== "string" || Number.isNaN(startTime.getTime())) {
      throw makeError(400, "Please choose a date and start time");
    }
    fields.startTime = startTime;
  }

  if (body.accessMode !== undefined) {
    if (!accessModes.includes(body.accessMode)) {
      throw makeError(400, "Access mode must be code or code_names");
    }
    fields.accessMode = body.accessMode;
  }

  if (body.requiresApproval !== undefined) {
    if (typeof body.requiresApproval !== "boolean") {
      throw makeError(400, "Waiting room must be on or off");
    }
    fields.requiresApproval = body.requiresApproval;
  }

  return fields;
}

module.exports = validateSession;
