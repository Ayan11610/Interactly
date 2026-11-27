// File: frontend/services/activityTypes.js
// Purpose: The name and colours shown for each activity type. Colours come from the
//          design (IS-01 type chips and IS-12 type tiles) through the design tokens.
// Screens: IS-01, IS-04, IS-10, IS-11, IS-12

export const activityTypes = {
  quiz: { label: "Quiz", swatch: "var(--activity-quiz)", tint: "var(--activity-quiz-tint)" },
  poll: { label: "Poll", swatch: "var(--activity-poll)", tint: "var(--activity-poll-tint)" },
  true_false: { label: "True / False", swatch: "var(--activity-poll)", tint: "var(--activity-poll-tint)" },
};

// Returns the label for a type, e.g. "true_false" -> "True / False"
export function getActivityTypeLabel(type) {
  if (activityTypes[type]) {
    return activityTypes[type].label;
  }
  return type;
}
