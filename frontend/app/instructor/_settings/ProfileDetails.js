// File: frontend/app/instructor/_settings/ProfileDetails.js
// Purpose: The details card of the profile page: email, member since and plan.
//          Institution and Courses from the design are left out (owner decision, step 5).
// Source: docs/design/screens/IAM-10.html (second card)
// Screens: IAM-10 User Profile

import Card from "@/components/ui/Card/Card";
import Badge from "@/components/ui/Badge/Badge";
import { getPlanName } from "@/utils/planName";
import styles from "./Profile.module.css";

// Turns "2025-08-14T10:00:00Z" into "August 2025"
function formatMemberSince(createdAt) {
  if (!createdAt) {
    return "";
  }
  const date = new Date(createdAt);
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

// profile = { email, createdAt, ... } from AuthContext
export default function ProfileDetails({ profile }) {
  return (
    <Card>
      <dl className={styles.details}>
        <dt className={styles.term}>Email</dt>
        <dd className={styles.value}>{profile.email}</dd>
        <dt className={styles.term}>Member since</dt>
        <dd className={styles.value}>{formatMemberSince(profile.createdAt)}</dd>
        <dt className={styles.term}>Plan</dt>
        <dd className={styles.value}>
          <Badge tone="lime" small>
            {getPlanName(profile)}
          </Badge>
        </dd>
      </dl>
    </Card>
  );
}
