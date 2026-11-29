// File: frontend/components/ui/Table/Table.js
// Purpose: The design-system table: bordered box, sunken header row, hairline rows.
//          Scrolls sideways inside its box on small screens. With onRowClick the whole row can
//          be clicked (clicks on links and buttons inside the row still do their own thing).
// Source: docs/design/system/components.d.ts (TableProps)
// Screens: PUB-02 and any screen with a data table

import styles from "./Table.module.css";

// Shows a table. columns = [{ key, label, align, mono }], rows = [{ [key]: cell content }].
// caption is read by screen readers only. onRowClick(rowIndex) is optional.
export default function Table({ columns, rows, caption, onRowClick }) {
  // Runs onRowClick unless the click was on a link or button inside the row
  function handleRowClick(event, rowIndex) {
    if (event.target.closest("a, button")) {
      return;
    }
    onRowClick(rowIndex);
  }

  // Only tables that ask for it get the click handler, so the table still works on
  // server-rendered pages (e.g. Pricing), where handlers are not allowed
  let rowClass = styles.row;
  let makeRowHandler = () => undefined;
  if (onRowClick) {
    rowClass = styles.row + " " + styles.clickable;
    makeRowHandler = (rowIndex) => (event) => handleRowClick(event, rowIndex);
  }

  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" style={{ textAlign: column.align || "left" }}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className={rowClass}
              style={{ animationDelay: rowIndex * 40 + "ms" }}
              onClick={makeRowHandler(rowIndex)}
            >
              {columns.map((column) => {
                let cellClass = undefined;
                if (column.mono) {
                  cellClass = styles.mono;
                }
                return (
                  <td key={column.key} className={cellClass} style={{ textAlign: column.align || "left" }}>
                    {row[column.key]}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
