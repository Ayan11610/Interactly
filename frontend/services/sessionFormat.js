// File: frontend/services/sessionFormat.js
// Purpose: Shows session codes and times the way the designs write them:
//          "482 913", "Thu 27 Nov · 11:00", "20 Nov" and "11:02".
// Screens: SM-01 to SM-07, GEN-01 (Next up)

// "482913" -> "482 913"
export function formatJoinCode(code) {
  return code.slice(0, 3) + " " + code.slice(3);
}

// Returns the time of day as "11:02"
export function formatClock(value) {
  return new Date(value).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

// Returns the date as "20 Nov"
export function formatShortDate(value) {
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// Returns "Thu 27 Nov · 11:00"
export function formatSessionTime(value) {
  const day = new Date(value).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  return day.replace(",", "") + " · " + formatClock(value);
}

// Writes a number with two digits, e.g. 5 -> "05"
function pad(number) {
  return String(number).padStart(2, "0");
}

// Splits a date into the "yyyy-mm-dd" and "hh:mm" values that date / time inputs use (local time)
export function toDateAndTime(value) {
  const date = new Date(value);
  return {
    date: date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()),
    time: pad(date.getHours()) + ":" + pad(date.getMinutes()),
  };
}
