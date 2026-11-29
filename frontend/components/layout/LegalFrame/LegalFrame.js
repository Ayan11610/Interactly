// File: frontend/components/layout/LegalFrame/LegalFrame.js
// Purpose: Frame for the public Terms, Privacy and About pages. A logged-in instructor sees
//          them inside the app shell (SideNav + TopBar), as in the design; everyone else
//          sees the compact public header and footer. While the login is still being
//          checked the public version is shown, so visitors never wait.
//          No backend call is made here: the profile is already loaded by AuthContext.
// Screens: GEN-09, GEN-10, GEN-11

"use client";

import { useAuth } from "@/hooks/useAuth";
import AppShell from "@/components/layout/AppShell/AppShell";
import PublicHeader from "@/components/layout/PublicHeader/PublicHeader";
import PublicFooter from "@/components/layout/PublicFooter/PublicFooter";
import Container from "@/components/ui/Container/Container";
import styles from "./LegalFrame.module.css";

// screenCode is printed in the public footer, e.g. "GEN-09"
export default function LegalFrame({ screenCode, children }) {
  const { profile } = useAuth();

  if (profile && profile.role === "instructor") {
    return <AppShell>{children}</AppShell>;
  }

  return (
    <div className={styles.page}>
      <PublicHeader compact />
      <main>
        <Container className={styles.main}>{children}</Container>
      </main>
      <PublicFooter compact screenCode={screenCode} />
    </div>
  );
}
