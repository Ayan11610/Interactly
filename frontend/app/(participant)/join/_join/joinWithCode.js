// File: frontend/app/(participant)/join/_join/joinWithCode.js
// Purpose: The join steps behind the Join button: someone who is not logged in is signed in as
//          a guest first (Supabase anonymous sign-in), then the code is sent to the backend.
// Screens: SM-13 (Join), activity diagram ("Join as guest?" -> Enter Display Name)
// Diagram: sequence 5.5.3 (joinSession(sessionCode, displayName))

import { supabase } from "@/services/supabaseClient";
import { signInAsGuest } from "@/services/authService";
import { joinSession } from "@/services/joinService";

// Returns a login token, signing in as a guest when nobody is logged in
async function getToken(session) {
  if (session) {
    return session.access_token;
  }
  const guest = await signInAsGuest();
  if (guest.error) {
    throw new Error(guest.error);
  }
  const { data } = await supabase.auth.getSession();
  return data.session.access_token;
}

// Joins the session; returns { session, participant } or throws (with .reason when refused)
export async function joinWithCode(session, code, displayName) {
  const token = await getToken(session);
  return joinSession(token, code, displayName);
}
