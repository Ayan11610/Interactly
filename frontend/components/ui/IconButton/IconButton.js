// File: frontend/components/ui/IconButton/IconButton.js
// Purpose: The design-system square button that shows only an icon. label is read by
//          screen readers and shown as a tooltip, because there is no visible text.
// Source: docs/design/system/components.d.ts (IconButtonProps), components.css (.ix-icon-btn)
// Screens: IS-01, IS-02 (Edit details / Delete on presentation cards) and later screens

import Link from "next/link";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./IconButton.module.css";

// Shows the button, or a link when given href. bare = no border or shadow.
// Other props (onClick, disabled) go to the <button>.
export default function IconButton({ icon, label, bare = false, href, ...rest }) {
  let classes = styles.button;
  if (bare) {
    classes = classes + " " + styles.bare;
  }

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={label} title={label}>
        <Icon name={icon} />
      </Link>
    );
  }

  return (
    <button type="button" className={classes} aria-label={label} title={label} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
