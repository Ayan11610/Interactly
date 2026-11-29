// File: frontend/app/(participant)/join/_join/JoinForm.js
// Purpose: The Join a session screen: the 6-digit code boxes and the name field. Logged-in
//          participants join with their account name, so the name field is replaced by
//          "Joining as ...". The design's "Scan it instead" (QR code) is left out.
// Source: docs/design/screens/SM-13.html
// Screens: SM-13 Join Session (same design as AIH-03)

import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import TextField from "@/components/ui/TextField/TextField";
import Alert from "@/components/ui/Alert/Alert";
import PhoneScreen from "@/components/layout/PhoneScreen/PhoneScreen";
import CodeBoxes from "@/components/ui/CodeBoxes/CodeBoxes";
import JoinHeader from "@/components/layout/JoinHeader/JoinHeader";
import styles from "./Join.module.css";

// form = { code, name, nameError, error, busy }; onChange(field, value); onSubmit()
export default function JoinForm({ form, onChange, onSubmit, accountName, loggedIn }) {
  // The Join button only works once all six digits are in
  const ready = form.code.length === 6 && !form.busy;

  // Sends the form (Enter in the name box works too)
  function handleSubmit(event) {
    event.preventDefault();
    if (ready) {
      onSubmit();
    }
  }

  const footer = (
    <>
      <Button type="submit" form="join-form" variant="primary" size="lg" block iconAfter="arrow-right" disabled={!ready}>
        {form.busy ? "Joining…" : "Join session"}
      </Button>
      {!loggedIn && (
        <p className={styles.footerNote}>
          Have an account? <Link href="/student/login?next=/join">Log in</Link>
        </p>
      )}
    </>
  );

  return (
    <PhoneScreen header={<JoinHeader />} footer={footer}>
      <form id="join-form" className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>Join a session</h1>
          <p className={styles.lead}>Type the 6-digit code from the big screen.</p>
        </div>
        {form.error && <Alert tone="error" title="Couldn't join">{form.error}</Alert>}
        <div className={styles.codeField}>
          <label htmlFor="session-code" className={styles.label}>Session code</label>
          <CodeBoxes id="session-code" value={form.code} onChange={(code) => onChange("code", code)} />
        </div>
        {accountName && <p className={styles.joiningAs}>Joining as <strong>{accountName}</strong></p>}
        {!accountName && (
          <TextField
            label="Your name (optional)"
            placeholder="Shown on the leaderboard"
            maxLength={40}
            value={form.name}
            error={form.nameError}
            onChange={(e) => onChange("name", e.target.value)}
          />
        )}
        {!loggedIn && <p className={styles.handNote}>no account needed, just jump in</p>}
      </form>
    </PhoneScreen>
  );
}
