// File: frontend/app/instructor/_settings/ProfileSummary.js
// Purpose: The top card of the profile page: big avatar, name, title and "Edit profile".
// Source: docs/design/screens/IAM-10.html (first card)
// Screens: IAM-10 User Profile

import Card from "@/components/Card/Card";
import Avatar from "@/components/Avatar/Avatar";
import Button from "@/components/Button/Button";
import { getInitials } from "@/services/userDisplay";
import styles from "./Profile.module.css";

// profile = { name, designation, ... } from AuthContext
export default function ProfileSummary({ profile }) {
  return (
    <Card>
      <div className={styles.summary}>
        <Avatar initials={getInitials(profile.name)} size={88} decorative />
        <div className={styles.names}>
          <h2 className={styles.name}>{profile.name || "No name yet"}</h2>
          <span className={styles.title}>{profile.designation || "Add your title, e.g. Assistant Professor"}</span>
        </div>
        <Button href="/instructor/profile/edit" size="md" icon="edit">
          Edit profile
        </Button>
      </div>
    </Card>
  );
}
