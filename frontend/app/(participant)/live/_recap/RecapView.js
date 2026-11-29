// File: frontend/app/(participant)/live/_recap/RecapView.js
// Purpose: The participant's recap of the session's True / False and Quiz activities: right
//          answers ("4/5 correct"), rank ("6th of 26 · top 25%"), points, accuracy bar,
//          stickers, each answer, and the people ranked around them. "Share recap card" from
//          the design is left out (no sharing in phase 1).
// Source: docs/design/screens/QZ-08.html
// Screens: QZ-08 Participant quiz results, ERR-08

"use client";

import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import PhoneScreen from "@/components/layout/PhoneScreen/PhoneScreen";
import AppLoader from "@/components/layout/AppLoader/AppLoader";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchRecap } from "@/services/joinService";
import { formatJoinCode } from "@/utils/sessionFormat";
import RecapLists from "./RecapLists";
import styles from "./Recap.module.css";

// Returns "1st", "2nd", "3rd", "4th" ...
function ordinal(number) {
  const lastTwo = number % 100;
  if (lastTwo >= 11 && lastTwo <= 13) {
    return number + "th";
  }
  const endings = { 1: "st", 2: "nd", 3: "rd" };
  return number + (endings[number % 10] || "th");
}

// sessionId comes from the URL
export default function RecapView({ sessionId }) {
  const { data, error, errorStatus, retry } = useApiData((token) => fetchRecap(token, sessionId), sessionId);

  if (error) {
    return <ErrorState title="Your recap didn't load" text={error} onRetry={retry} status={errorStatus} homeHref="/join" />;
  }
  if (!data) {
    return <AppLoader message="Adding up your points…" />;
  }

  const topPercent = Math.max(1, Math.round((data.rank / data.peopleCount) * 100));
  const header = (
    <header className={styles.header}>
      <span className={styles.code}>{formatJoinCode(data.session.sessionCode)}</span>
      <Badge tone="peach">Quiz complete</Badge>
    </header>
  );
  const footer = (
    <Button size="lg" block href={"/live/" + sessionId}>
      Back to the lobby
    </Button>
  );

  return (
    <PhoneScreen header={header} footer={footer}>
      <div className={styles.recap}>
        <div>
          <span className={styles.eyebrow}>{data.session.hostName ? "Hosted by " + data.session.hostName : "Your recap"}</span>
          <h1 className={styles.title}>{data.session.title}</h1>
        </div>
        <section className={styles.card} aria-label="Your recap">
          <div className={styles.cardTop}>
            <div>
              <span className={styles.big}>{data.correct + "/" + data.answered}</span>
              <span className={styles.small}>correct</span>
            </div>
            <div className={styles.rankSide}>
              <span className={styles.rank}>{ordinal(data.rank)}</span>
              <span className={styles.small}>{"of " + data.peopleCount + " · top " + topPercent + "%"}</span>
              <span className={styles.points}>{data.points + " pts"}</span>
            </div>
          </div>
          <div className={styles.accuracyRow}>
            <span>Accuracy</span>
            <span>{data.accuracy}%</span>
          </div>
          <div className={styles.meter} aria-label={"Accuracy " + data.accuracy + " percent"}>
            <span className={styles.meterFill} style={{ width: data.accuracy + "%" }} />
          </div>
          <div className={styles.stickers}>
            <span className={styles.stickersTitle}>Stickers earned</span>
            {data.stickers.length === 0 && <span className={styles.small}>None yet. Keep answering.</span>}
            {data.stickers.map((sticker) => (
              <Badge key={sticker} tone="lime">{sticker}</Badge>
            ))}
          </div>
        </section>
        <RecapLists answers={data.answers} around={data.around} />
      </div>
    </PhoneScreen>
  );
}
