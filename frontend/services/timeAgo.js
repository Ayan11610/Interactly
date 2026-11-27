// File: frontend/services/timeAgo.js
// Purpose: Turns a date into the short wording the design uses for "last edited":
//          "Just now", "2h ago", "Yesterday", "3 days ago", "Last week", "2 weeks ago", "12 Oct".
// Screens: IS-01, IS-02 (presentation cards), IS-10, IS-11

const hour = 60 * 60 * 1000;
const day = 24 * hour;

// Returns the wording for the given date (an ISO string or Date)
export function timeAgo(value) {
  const date = new Date(value);
  const passed = Date.now() - date.getTime();

  if (passed < hour) {
    return "Just now";
  }
  if (passed < day) {
    return Math.floor(passed / hour) + "h ago";
  }
  if (passed < 2 * day) {
    return "Yesterday";
  }
  if (passed < 7 * day) {
    return Math.floor(passed / day) + " days ago";
  }
  if (passed < 14 * day) {
    return "Last week";
  }
  if (passed < 30 * day) {
    return Math.floor(passed / (7 * day)) + " weeks ago";
  }
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
