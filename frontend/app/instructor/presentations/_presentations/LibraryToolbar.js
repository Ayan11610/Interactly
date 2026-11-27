// File: frontend/app/instructor/presentations/_presentations/LibraryToolbar.js
// Purpose: The row above the library: search box, the "All" filter and the sort button.
//          Course filters and "Shared with me" are left out (owner decision, step 7).
// Source: docs/design/screens/IS-02.html
// Screens: IS-02 Presentation Library, SM-05, SM-06, SM-07 (session lists)

import TextField from "@/components/TextField/TextField";
import Button from "@/components/Button/Button";
import styles from "./Presentations.module.css";

// search / onSearch hold the search text; sort is "recent" or "title"; onSort switches it.
// searchLabel names the search box for screen readers (the session lists reuse this toolbar).
export default function LibraryToolbar({ search, onSearch, sort, onSort, searchLabel = "Search presentations" }) {
  let sortLabel = "Sort: recent";
  let nextSort = "title";
  if (sort === "title") {
    sortLabel = "Sort: A to Z";
    nextSort = "recent";
  }

  return (
    <div className={styles.toolbar}>
      <div className={styles.search}>
        <TextField
          type="search"
          icon="search"
          aria-label={searchLabel}
          placeholder="Search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <button type="button" className={styles.chip} aria-pressed="true">
        All
      </button>
      <span className={styles.spacer} />
      <Button icon="sort" onClick={() => onSort(nextSort)}>
        {sortLabel}
      </Button>
    </div>
  );
}
