// File: frontend/app/instructor/activity-bank/_activities/ActivityToolbar.js
// Purpose: The row above the activity table: search, the type filters and the sort button.
//          The filters are the phase 1 types (Quiz, Poll, True / False) instead of the
//          design's Word cloud and Q&A, which cannot be made yet.
// Source: docs/design/screens/IS-10.html
// Screens: IS-10 Activity Bank, IS-11 Activity Library

import TextField from "@/components/TextField/TextField";
import Button from "@/components/Button/Button";
import { activityTypes } from "@/services/activityTypes";
import shared from "../../presentations/_presentations/Presentations.module.css";

// type is "" (all) or a type key; sort is "recent" or "title"
export default function ActivityToolbar({ search, onSearch, type, onType, sort, onSort }) {
  let sortLabel = "Sort: recent";
  let nextSort = "title";
  if (sort === "title") {
    sortLabel = "Sort: A to Z";
    nextSort = "recent";
  }

  const filters = [{ value: "", label: "All types" }];
  for (const key of Object.keys(activityTypes)) {
    filters.push({ value: key, label: activityTypes[key].label });
  }

  return (
    <div className={shared.toolbar}>
      <div className={shared.search}>
        <TextField
          type="search"
          icon="search"
          aria-label="Search activities"
          placeholder="Search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      {filters.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={shared.chip}
          aria-pressed={type === filter.value}
          onClick={() => onType(filter.value)}
        >
          {filter.label}
        </button>
      ))}
      <span className={shared.spacer} />
      <Button icon="sort" onClick={() => onSort(nextSort)}>
        {sortLabel}
      </Button>
    </div>
  );
}
