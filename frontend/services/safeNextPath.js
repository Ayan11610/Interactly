// File: frontend/services/safeNextPath.js
// Purpose: Checks the "?next=" value used to send a user back (e.g. to a join link) after
//          sign-up. Only paths on our own site are allowed, so a link cannot send users elsewhere.
// Screens: IAM-04, IAM-07, IAM-08, IAM-09

// Returns the path if it is on our own site (e.g. "/join/ABC123"), otherwise ""
export function safeNextPath(value) {
  if (typeof value !== "string") {
    return "";
  }
  // Must start with one "/"; "//site.com" and "/\site.com" would open another website
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return "";
  }
  return value;
}

// Adds "next=<path>" to a URL that already has a "?" in it, if there is a safe next path
export function addNextParam(url, next) {
  const path = safeNextPath(next);
  if (path === "") {
    return url;
  }
  return url + "&next=" + encodeURIComponent(path);
}
