// File: frontend/app/instructor/sessions/_sessions/checkSessionForm.js
// Purpose: Checks the session form before it is sent and builds the request body.
// Screens: SM-02 Create Session, SM-03 Edit Session Details

// Returns { errors, fields }: errors has a message per wrong field (empty when all is fine);
// fields is the body for the backend (startTime in ISO format, from the local date and time).
export function checkSessionForm(values) {
  const errors = {};
  if (values.presentationId === "") {
    errors.presentationId = "Please choose a presentation.";
  }
  if (values.date === "") {
    errors.date = "Please choose a date.";
  }
  if (values.time === "") {
    errors.time = "Please choose a start time.";
  }

  let fields = null;
  if (Object.keys(errors).length === 0) {
    let accessMode = "code";
    if (values.askNames) {
      accessMode = "code_names";
    }
    fields = {
      presentationId: Number(values.presentationId),
      startTime: new Date(values.date + "T" + values.time).toISOString(),
      accessMode: accessMode,
      requiresApproval: values.waitingRoom,
    };
  }
  return { errors: errors, fields: fields };
}
