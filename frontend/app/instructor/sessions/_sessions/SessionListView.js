// File: frontend/app/instructor/sessions/_sessions/SessionListView.js
// Purpose: One session list (active, upcoming or completed) with search and sort, shared by
//          SM-05, SM-06 and SM-07. On SM-06, ?created=<id> shows the ST-34 "Session created" toast.
//          Start (SM-06) opens the POP-06 pop-up, then Session Details.
// Source: docs/design/screens/SM-05.html, SM-06.html, SM-07.html, ST-12.html, ST-13.html, ST-34.html
// Screens: SM-05, SM-06, SM-07, ST-12, ST-13, ST-34, POP-06, ERR-08

"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Table from "@/components/ui/Table/Table";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import Toast from "@/components/ui/Toast/Toast";
import { useApiData } from "@/hooks/useApiData";
import { fetchSessions } from "@/services/sessionService";
import { formatJoinCode } from "@/utils/sessionFormat";
import SessionStatusDialog from "@/components/session/SessionStatusDialog/SessionStatusDialog";
import LibraryToolbar from "@/components/ui/LibraryToolbar/LibraryToolbar";
import { sessionKinds, pickSessions } from "./sessionKinds";
import { sessionColumns, buildSessionRow } from "./sessionTables";
import shared from "@/styles/page.module.css";

// Returns the sessions whose title contains the search text, in the chosen order
function filterAndSort(sessions, search, sort) {
  const words = search.trim().toLowerCase();
  const shown = [];
  for (const session of sessions) {
    if (session.title.toLowerCase().includes(words)) {
      shown.push(session);
    }
  }
  if (sort === "title") {
    shown.sort((a, b) => a.title.localeCompare(b.title));
  }
  return shown;
}

// kind is "active", "upcoming" or "completed"
export default function SessionListView({ kind }) {
  const router = useRouter();
  const params = useSearchParams();
  const [toStart, setToStart] = useState(null);
  const { data, error, errorStatus, retry } = useApiData(fetchSessions, kind);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [createdId, setCreatedId] = useState(Number(params.get("created")));

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={320} />;
  }

  const sessions = pickSessions(data, kind);
  const created = data.find((item) => item.id === createdId);
  let toast = null;
  if (created) {
    toast = (
      <Toast
        title="Session created"
        text={"Code " + formatJoinCode(created.sessionCode) + " is ready to share"}
        onClose={() => setCreatedId(0)}
      />
    );
  }

  if (sessions.length === 0) {
    return (
      <EmptyState
        title={sessionKinds[kind].emptyTitle}
        text={sessionKinds[kind].emptyText}
        actionLabel="Create session"
        actionHref="/instructor/sessions/new"
      />
    );
  }

  const rows = [];
  for (const session of filterAndSort(sessions, search, sort)) {
    rows.push(buildSessionRow(session, kind, setToStart));
  }

  return (
    <>
      <LibraryToolbar search={search} onSearch={setSearch} sort={sort} onSort={setSort} searchLabel="Search sessions" />
      {rows.length === 0 && <p className={shared.noMatch}>No sessions match “{search.trim()}”.</p>}
      {rows.length > 0 && <Table columns={sessionColumns[kind]} rows={rows} caption="Sessions" />}
      {toast}
      {toStart && (
        <SessionStatusDialog
          action="start"
          session={toStart}
          onDone={(started) => router.push("/instructor/sessions/" + started.id)}
          onClose={() => setToStart(null)}
        />
      )}
    </>
  );
}
