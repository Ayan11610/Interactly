// File: frontend/components/presentation/PresentationCard/PresentationCard.js
// Purpose: One presentation card: a cream 16:9 cover with the title and one of five
//          coloured shapes (picked by the presentation id, so a card keeps its look), then the title,
//          "12 slides · 5 activities" and when it was last edited. The cover and title open
//          the editor. Edit details and Delete are small icon buttons (owner decision, step 7),
//          because the phase 1 designs have no other place for them.
// Source: docs/design/screens/IS-01.html, IS-02.html (presentation cards)
// Screens: IS-01, IS-02, GEN-01 (Recent presentations)

import Link from "next/link";
import IconButton from "@/components/ui/IconButton/IconButton";
import { timeAgo } from "@/utils/timeAgo";
import styles from "./PresentationCard.module.css";
import looks from "./CoverLooks.module.css";

// The cover shape colour changes from card to card, as in the design
const coverColours = ["var(--answer-a)", "var(--answer-b)", "var(--answer-c)"];

// The five cover shapes: the design's circle, then four variations
const coverShapes = [
  styles.circle,
  looks.shape + " " + looks.square,
  looks.shape + " " + looks.arch,
  looks.shape + " " + looks.band,
  looks.shape + " " + looks.sun,
];

// Returns "1 slide" / "12 slides" style text
function countText(count, singular, plural) {
  if (count === 1) {
    return "1 " + singular;
  }
  return count + " " + plural;
}

// presentation comes from the backend; its id picks the cover look and colour; index sets the fade-in delay.
// onDelete(presentation) runs when the trash button is pressed.
export default function PresentationCard({ presentation, index, onDelete }) {
  const editorHref = "/instructor/presentations/" + presentation.id;
  const shapeColour = coverColours[presentation.id % coverColours.length];
  const lookNumber = presentation.id % coverShapes.length;
  let coverClass = styles.cover;
  if (lookNumber === 4) {
    coverClass = styles.cover + " " + looks.tinted;
  }

  return (
    <article className={styles.card} style={{ animationDelay: index * 40 + "ms" }}>
      <Link href={editorHref} className={coverClass} tabIndex={-1} aria-hidden="true">
        <span className={styles.coverTitle}>{presentation.title}</span>
        <span className={coverShapes[lookNumber]} style={{ background: shapeColour }} />
        <span className={styles.chips}>
          <span className={styles.chip} style={{ background: "var(--answer-a)" }} />
          <span className={styles.chip} style={{ background: "var(--answer-b)" }} />
          <span className={styles.chip} style={{ background: "var(--answer-c)" }} />
        </span>
      </Link>
      <div className={styles.info}>
        <div className={styles.titleRow}>
          <Link href={editorHref} className={styles.title}>
            {presentation.title}
          </Link>
          <span className={styles.actions}>
            <IconButton icon="edit" label={"Edit details of " + presentation.title} bare href={editorHref + "/edit"} />
            <IconButton icon="trash" label={"Delete " + presentation.title} bare onClick={() => onDelete(presentation)} />
          </span>
        </div>
        <span className={styles.meta}>
          <span>
            {countText(presentation.slideCount, "slide", "slides")} · {countText(presentation.activityCount, "activity", "activities")}
          </span>
          <span>{timeAgo(presentation.updatedAt)}</span>
        </span>
      </div>
    </article>
  );
}
