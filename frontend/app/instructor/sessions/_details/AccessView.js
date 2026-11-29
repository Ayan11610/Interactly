// File: frontend/app/instructor/sessions/_details/AccessView.js
// Purpose: Session Access Information: the big join code, where to type it, "Copy link", and
//          the access rules. The rules save straight away, but only before the session starts
//          (the backend refuses changes after that). The QR code opens the join link.
//          "Show on projector" opens LC-02. "University accounts only" is greyed out: it is
//          not in phase 1.
// Source: docs/design/screens/SM-10.html
// Screens: SM-10 Session Access Information, ERR-08

"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import Toggle from "@/components/ui/Toggle/Toggle";
import QrCode from "@/components/session/QrCode/QrCode";
import Toast from "@/components/ui/Toast/Toast";
import Alert from "@/components/ui/Alert/Alert";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchSession, updateSession } from "@/services/sessionService";
import { formatJoinCode } from "@/utils/sessionFormat";
import BackLink from "@/components/ui/BackLink/BackLink";
import columns from "@/styles/columns.module.css";
import shared from "@/styles/page.module.css";
import styles from "./Details.module.css";

// sessionId comes from the URL
export default function AccessView({ sessionId }) {
  const { session } = useAuth();
  const { data, error, errorStatus, retry, setData } = useApiData((token) => fetchSession(token, sessionId), sessionId);
  const [toast, setToast] = useState("");
  const [saveError, setSaveError] = useState("");

  if (error) {
    return <ErrorState title="This session didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={320} />;
  }

  // Copies the join link and shows a toast
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(data.joinLink);
      setToast("Link copied");
    } catch (err) {
      setSaveError("Your browser did not allow copying. The link is: " + data.joinLink);
    }
  }

  // Saves one access rule straight away
  async function saveRule(fields) {
    setSaveError("");
    try {
      const updated = await updateSession(session.access_token, sessionId, fields);
      setData({ ...updated, joinQr: data.joinQr });
      setToast("Saved");
    } catch (err) {
      setSaveError(err.message);
    }
  }

  // "Names required" switches between the two access modes
  let nextAccessMode = "code";
  if (data.accessMode !== "code_names") {
    nextAccessMode = "code_names";
  }
  const locked = data.status !== "scheduled";
  const site = new URL(data.joinLink).host + "/join";

  return (
    <>
      <PageHeader screenId="SM-10" eyebrow="Session Access Information" title="Session access" />
      <BackLink href={"/instructor/sessions/" + sessionId}>{data.title}</BackLink>
      {saveError && <Alert tone="error" title="That didn't work">{saveError}</Alert>}
      <div className={columns.columns}>
        <div className={columns.wide}>
          <Card raised className={styles.qrPanel}>
            <QrCode svg={data.joinQr} code={data.sessionCode} size={200} />
            <div className={styles.qrText}>
              <span className={styles.label}>Join code</span>
              <span className={styles.hugeCode}>{formatJoinCode(data.sessionCode)}</span>
              <span>
                Go to <strong>{site}</strong> and type the code, or scan the QR code.
              </span>
              <div className={styles.rowActions}>
                <Button icon="copy" size="md" onClick={handleCopy}>Copy link</Button>
                <Button icon="presentation" size="md" href={"/projector/" + data.id} target="_blank" rel="noopener">
                  Show on projector
                </Button>
              </div>
            </div>
          </Card>
        </div>
        <div className={columns.narrow}>
          <Card className={shared.panel}>
            <h4 className={shared.panelTitle}>Access rules</h4>
            {locked && <p className={shared.noMatch}>Access rules can only be changed before the session starts.</p>}
            <Toggle label="Names required" description="No anonymous joins" checked={data.accessMode === "code_names"} disabled={locked} onChange={() => saveRule({ accessMode: nextAccessMode })} />
            <Toggle label="Waiting room" description="You admit people" checked={data.requiresApproval} disabled={locked} onChange={(on) => saveRule({ requiresApproval: on })} />
            <Toggle label="University accounts only" description="Coming soon" disabled title="Coming soon" />
          </Card>
        </div>
      </div>
      {toast && <Toast title={toast} onClose={() => setToast("")} />}
    </>
  );
}
