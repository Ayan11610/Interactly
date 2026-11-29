// File: frontend/app/(participant)/join/_join/JoinView.js
// Purpose: Runs the join flow and picks the screen: the form (SM-13), "That code doesn't exist"
//          (SM-20), or one of the "can't get in" screens (SM-19, SM-21 to SM-25). A successful
//          join opens the lobby. A code from a join link (?code=) is filled in for the person.
// Screens: SM-13, SM-19 to SM-25, ERR-25
// Diagram: activity diagram (Enter Session Code -> Validate Session Code & Access ->
//          "Access permitted?" No: Display Access Error / Yes: Join Live Session)

"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import JoinForm from "./JoinForm";
import InvalidCode from "./InvalidCode";
import JoinProblem from "@/components/feedback/JoinProblem/JoinProblem";
import { problemScreen, joinFailedScreen } from "@/components/feedback/JoinProblem/problemScreens";
import { joinWithCode } from "./joinWithCode";

// Shows the join screens
export default function JoinView() {
  const router = useRouter();
  const params = useSearchParams();
  const { session, profile } = useAuth();
  const linkCode = (params.get("code") || "").replace(/\D/g, "").slice(0, 6);
  const [form, setForm] = useState({ code: linkCode, name: "", nameError: "", error: "", busy: false });
  const [invalidCode, setInvalidCode] = useState("");
  const [problem, setProblem] = useState(null);

  // Saves one field and clears the messages
  function handleChange(field, value) {
    setForm({ ...form, [field]: value, nameError: "", error: "" });
  }

  // Back to the form with the code cleared
  function reset() {
    setProblem(null);
    setInvalidCode("");
    setForm({ ...form, code: "", busy: false });
  }

  // Tries to join; on a refusal shows the matching screen
  async function submit() {
    setForm({ ...form, busy: true, error: "", nameError: "" });
    try {
      const result = await joinWithCode(session, form.code, form.name);
      router.push("/live/" + result.session.id);
    } catch (err) {
      const stopped = { ...form, busy: false, error: "", nameError: "" };
      if (err.reason === "name_required") {
        setForm({ ...stopped, nameError: "This session asks for your name." });
      } else if (err.reason === "not_found" && form.code !== linkCode) {
        setForm(stopped);
        setInvalidCode(form.code);
      } else if (err.reason || err.status === 403) {
        setForm(stopped);
        setProblem(problemScreen(err.reason, err.details, { reset: reset, retry: submit }));
      } else if (err.status === 0 || err.status >= 500) {
        setForm(stopped);
        setProblem(joinFailedScreen({ retry: submit }));
      } else {
        setForm({ ...stopped, error: err.message });
      }
    }
  }

  if (problem) {
    return <JoinProblem screen={problem} />;
  }
  if (invalidCode) {
    return <InvalidCode code={invalidCode} onBack={reset} />;
  }

  let accountName = "";
  if (profile && profile.role === "participant") {
    accountName = profile.name;
  }
  return <JoinForm form={form} onChange={handleChange} onSubmit={submit} accountName={accountName} loggedIn={Boolean(profile)} />;
}
