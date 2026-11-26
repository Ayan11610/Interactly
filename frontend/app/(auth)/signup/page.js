// File: frontend/app/(auth)/signup/page.js
// Purpose: Instructor sign-up page (route "/signup"). The design's Institution field is left
//          out on purpose (owner decision: not in the class diagram).
//          "/signup?role=participant&next=..." (e.g. from a join link) is sent on to the
//          student sign-up page, because participants sign up on IAM-04.
// Screens: IAM-02 Instructor Registration

import { redirect } from "next/navigation";
import AuthSplitLayout from "../_auth/AuthSplitLayout";
import AuthHeading from "../_auth/AuthHeading";
import SignUpForm from "../_auth/SignUpForm";
import { safeNextPath } from "@/services/safeNextPath";

export const metadata = {
  title: "Create your account · Interactly",
};

// Shows the IAM-02 card with the instructor sign-up form, or redirects participants to IAM-04
export default async function InstructorSignUpPage({ searchParams }) {
  const params = await searchParams;
  const nextPath = safeNextPath(params.next);

  if (params.role === "participant") {
    let studentPath = "/student/signup";
    if (nextPath !== "") {
      studentPath = studentPath + "?next=" + encodeURIComponent(nextPath);
    }
    redirect(studentPath);
  }

  return (
    <AuthSplitLayout screenCode="IAM-02" handNote="it's free, go on!">
      <AuthHeading title="Create your instructor account" text="Free for up to 3 sessions a month." />
      <SignUpForm nextPath={nextPath} />
    </AuthSplitLayout>
  );
}
