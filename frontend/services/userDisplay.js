// File: frontend/services/userDisplay.js
// Purpose: Small helpers that turn the profile name into what the app shows:
//          initials for the avatar and the first name for the greeting.
// Screens: GEN-01 and every instructor page (SideNav, TopBar)

// Returns "Noor Fatima" -> "NF", "Ali" -> "AL", and "?" when there is no name.
// Titles such as "Dr." are skipped so "Dr. Noor Fatima" also gives "NF".
export function getInitials(name) {
  const words = getNameWords(name);
  if (words.length === 0) {
    return "?";
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  const first = words[0].charAt(0);
  const last = words[words.length - 1].charAt(0);
  return (first + last).toUpperCase();
}

// Returns the first name, e.g. "Dr. Noor Fatima" -> "Noor". Empty text when there is no name.
export function getFirstName(name) {
  const words = getNameWords(name);
  if (words.length === 0) {
    return "";
  }
  return words[0];
}

// Splits a name into words and drops titles such as "Dr." or "Prof."
function getNameWords(name) {
  const titles = ["dr", "dr.", "prof", "prof.", "mr", "mr.", "ms", "ms.", "mrs", "mrs."];
  const words = [];
  const parts = (name || "").trim().split(/\s+/);
  for (const part of parts) {
    if (part !== "" && !titles.includes(part.toLowerCase())) {
      words.push(part);
    }
  }
  return words;
}
