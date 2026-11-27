// File: frontend/app/instructor/activity-bank/_activities/typeChoices.js
// Purpose: The twelve activity types on the Create Activity page, in the design's order,
//          with the colour of each type's square. Only Quiz, Poll and True / False can be
//          picked in phase 1 (owner decision, step 7); the others are greyed out.
// Source: docs/design/screens/IS-12.html ("Pick a type")
// Screens: IS-12 Create Activity

export const typeChoices = [
  { value: "quiz", label: "Quiz", swatch: "var(--activity-quiz)", ready: true },
  { value: "poll", label: "Poll", swatch: "var(--activity-poll)", ready: true },
  { value: "word_cloud", label: "Word cloud", swatch: "var(--activity-wordcloud)" },
  { value: "qa", label: "Q&A", swatch: "var(--activity-qa)" },
  { value: "rating", label: "Rating", swatch: "var(--activity-rating)" },
  { value: "open_ended", label: "Open-ended", swatch: "var(--bg-surface)" },
  { value: "fill_blanks", label: "Fill in the blanks", swatch: "var(--activity-quiz)" },
  { value: "true_false", label: "True / False", swatch: "var(--activity-poll)", ready: true },
  { value: "match_columns", label: "Match the columns", swatch: "var(--activity-rating)" },
  { value: "sequencing", label: "Sequencing", swatch: "var(--activity-quiz)" },
  { value: "sort_categories", label: "Sort into categories", swatch: "var(--activity-poll)" },
  { value: "exit_ticket", label: "Exit ticket", swatch: "var(--bg-surface)" },
];
