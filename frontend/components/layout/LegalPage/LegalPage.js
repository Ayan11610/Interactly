// File: frontend/components/layout/LegalPage/LegalPage.js
// Purpose: Body of the Terms, Privacy and About pages: page header, a card with one
//          section per heading, and an "On this page" list that jumps to each section.
//          Only the text changes between the three pages.
// Source: docs/design/screens/GEN-09.html (same layout in GEN-10 and GEN-11)
// Screens: GEN-09, GEN-10, GEN-11

import Card from "@/components/ui/Card/Card";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import styles from "./LegalPage.module.css";

// content = { screenId, eyebrow, title, sections: [{ id, heading, text }] }
export default function LegalPage({ content }) {
  return (
    <>
      <PageHeader screenId={content.screenId} eyebrow={content.eyebrow} title={content.title} />
      <div className={styles.columns}>
        <div className={styles.wide}>
          <Card className={styles.body}>
            {content.sections.map((section) => (
              <section key={section.id} id={section.id} className={styles.section}>
                <h3 className={styles.heading}>{section.heading}</h3>
                <p className={styles.text}>{section.text}</p>
              </section>
            ))}
          </Card>
        </div>
        <div className={styles.narrow}>
          <Card className={styles.aside}>
            <h4 className={styles.asideTitle}>On this page</h4>
            <nav aria-label="On this page" className={styles.links}>
              {content.sections.map((section) => (
                <a key={section.id} href={"#" + section.id} className={styles.link}>
                  {section.heading}
                </a>
              ))}
            </nav>
          </Card>
        </div>
      </div>
    </>
  );
}
