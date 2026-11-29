// File: frontend/components/help/HelpView.js
// Purpose: The Help page, shared by /instructor/help and the public /help: a search box, the four "get started" steps, the questions by topic
//          (each opens and closes) and a side column with shortcuts and useful links. Typing in
//          the search box keeps only the questions that contain the words.
// Screens: GEN-05 Help & Support

"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import TextField from "@/components/ui/TextField/TextField";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import columns from "@/styles/columns.module.css";
import StartSteps from "./StartSteps";
import HelpTopic from "./HelpTopic";
import HelpSide from "./HelpSide";
import { helpTopics } from "./helpTopics";
import styles from "./Help.module.css";

// Keeps the questions of one topic that contain every typed word
function filterTopic(topic, words) {
  const questions = topic.questions.filter((item) => {
    const text = (item.q + " " + item.a).toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return { topic: topic.topic, questions: questions };
}

// Shows the help page. links are the side column links (instructorHelpLinks or publicHelpLinks)
export default function HelpView({ links }) {
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase().split(/\s+/).filter((word) => word !== "");
  const topics = helpTopics.map((topic) => filterTopic(topic, words)).filter((topic) => topic.questions.length > 0);

  return (
    <>
      <PageHeader eyebrow="Help" title="Help & Support" />
      <div className={styles.search}>
        <TextField
          type="search"
          icon="search"
          aria-label="Search help"
          placeholder="Search help, e.g. waiting room, export, password"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      {words.length === 0 && <StartSteps />}
      <div className={columns.columns}>
        <div className={columns.wide + " " + styles.topics}>
          {topics.map((topic) => (
            <HelpTopic key={topic.topic} topic={topic} openAll={words.length > 0} />
          ))}
          {topics.length === 0 && (
            <EmptyState title="Nothing matches that" text="Try another word, or clear the search to see every question." />
          )}
        </div>
        <div className={columns.narrow}>
          <HelpSide links={links} />
        </div>
      </div>
    </>
  );
}
