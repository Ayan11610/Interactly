// File: frontend/app/(participant)/join/_join/InvalidCode.js
// Purpose: "That code doesn't exist": shows the code that was typed in red boxes, with
//          "Re-enter code" back to the form.
// Source: docs/design/screens/SM-20.html
// Screens: SM-20 Invalid Session Code (same design as ERR-26)

import Button from "@/components/ui/Button/Button";
import IconButton from "@/components/ui/IconButton/IconButton";
import PhoneScreen from "@/components/layout/PhoneScreen/PhoneScreen";
import CodeBoxes from "@/components/ui/CodeBoxes/CodeBoxes";
import { MonitorDoodle } from "@/components/ui/Doodles/Doodles";
import styles from "./Join.module.css";

// code is what was typed; onBack goes back to the form
export default function InvalidCode({ code, onBack }) {
  const header = (
    <header className={styles.header}>
      <IconButton icon="arrow-left" label="Back to join" onClick={onBack} />
      <span className={styles.screenId}>SM-20</span>
    </header>
  );
  const footer = (
    <>
      <Button variant="primary" size="lg" block onClick={onBack}>
        Re-enter code
      </Button>
      <p className={styles.footerNote}>Still stuck? Ask your instructor for the code.</p>
    </>
  );

  return (
    <PhoneScreen header={header} footer={footer}>
      <div className={styles.drawing}>
        <MonitorDoodle size={150} />
      </div>
      <div className={styles.titleBlock}>
        <h1 className={styles.problemTitle}>That code doesn&apos;t exist</h1>
        <p className={styles.problemText}>Check the screen and try again. Codes change for every session.</p>
      </div>
      <div className={styles.typed}>
        <span className={styles.label}>You typed</span>
        <CodeBoxes value={code} invalid />
        <span role="alert" className={styles.codeError}>
          No session uses {code.slice(0, 3) + " " + code.slice(3)}
        </span>
      </div>
      <p className={styles.handNote}>two digits swapped? happens to all of us</p>
    </PhoneScreen>
  );
}
