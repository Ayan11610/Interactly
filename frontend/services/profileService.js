// File: frontend/services/profileService.js
// Purpose: Calls our backend's profile routes with plain fetch.
//          GET reads the profile, POST creates it, PATCH saves changes, DELETE deletes the account.
// Screens: IAM-01 to IAM-08 and every logged-in page; IAM-11, IAM-12 (edit, delete)

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Sends one request with the login token (and an optional JSON body) and returns { status, body }
async function callProfileApi(method, accessToken, data) {
  const options = {
    method: method,
    headers: { Authorization: "Bearer " + accessToken },
  };
  if (data) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(data);
  }

  const response = await fetch(apiUrl + "/api/profiles/me", options);
  let body = {};
  try {
    body = await response.json();
  } catch (err) {
    body = {};
  }
  return { status: response.status, body: body };
}

// Returns the user's profile, creating it on the first login.
// Throws an Error with a readable message if the backend refuses.
export async function loadOrCreateProfile(accessToken) {
  const found = await callProfileApi("GET", accessToken);
  if (found.status === 200) {
    return found.body.profile;
  }

  if (found.status === 404) {
    const created = await callProfileApi("POST", accessToken);
    if (created.status === 200 || created.status === 201) {
      return created.body.profile;
    }
    throw new Error(created.body.error || "Could not create your profile");
  }

  throw new Error(found.body.error || "Could not load your profile");
}

// Saves { name, designation } (either can be left out) and returns the updated profile.
// Sending {} only copies the current login email into the profile (after an email change).
export async function updateMyProfile(accessToken, fields) {
  const result = await callProfileApi("PATCH", accessToken, fields);
  if (result.status === 200) {
    return result.body.profile;
  }
  throw new Error(result.body.error || "Could not save your profile");
}

// Deletes the user's account and profile. Throws an Error if the backend refuses.
export async function deleteMyAccount(accessToken) {
  const result = await callProfileApi("DELETE", accessToken);
  if (result.status !== 204) {
    throw new Error(result.body.error || "Could not delete your account");
  }
}
