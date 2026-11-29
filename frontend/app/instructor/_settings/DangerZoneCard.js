// File: frontend/app/instructor/_settings/DangerZoneCard.js
// Purpose: The "Danger zone" card of Account Settings: Log out (opens POP-01) and
//          Delete account (opens POP-02).
// Source: docs/design/screens/IAM-12.html (third card)
// Screens: IAM-12 Account Settings, POP-01, POP-02

"use client";

import { useState } from "react";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import LogOutDialog from "./LogOutDialog";
import DeleteAccountDialog from "./DeleteAccountDialog";
import styles from "./Settings.module.css";

// Shows the two buttons and whichever dialog is open ("", "logout" or "delete")
export default function DangerZoneCard() {
  const [openDialog, setOpenDialog] = useState("");

  // Closes whichever dialog is open
  function closeDialog() {
    setOpenDialog("");
  }

  return (
    <Card>
      <h3 className={styles.cardTitle}>Danger zone</h3>
      <div className={styles.dangerButtons}>
        <Button size="md" icon="log-out" onClick={() => setOpenDialog("logout")}>
          Log out
        </Button>
        <Button variant="danger" size="md" icon="trash" onClick={() => setOpenDialog("delete")}>
          Delete account
        </Button>
      </div>
      {openDialog === "logout" && <LogOutDialog onClose={closeDialog} />}
      {openDialog === "delete" && <DeleteAccountDialog onClose={closeDialog} />}
    </Card>
  );
}
