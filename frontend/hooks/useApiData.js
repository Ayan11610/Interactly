// File: frontend/hooks/useApiData.js
// Purpose: Loads data from our backend when a page opens, using the login token, and keeps
//          the loading / error / loaded state in one place so every list page works the same.
// Screens: IS-01, IS-02, IS-05 (and later list pages)

"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

// loader(token) is an async function that returns the data (e.g. fetchPresentations).
// key is anything that should load the data again when it changes (e.g. an id from the URL).
// Returns { data, error, errorStatus, retry, refresh, setData }: data is null while loading.
// errorStatus is the failed request's HTTP status (0 when the server wasn't reached).
// retry() shows the loading state again; refresh() reloads quietly, keeping the old data on screen.
export function useApiData(loader, key) {
  const { session } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState(undefined);
  const [attempt, setAttempt] = useState(0);
  const token = session ? session.access_token : "";

  useEffect(() => {
    let active = true;

    // Calls the loader and keeps the result, unless the page was left meanwhile
    async function load() {
      try {
        const loaded = await loader(token);
        if (active) {
          setData(loaded);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setErrorStatus(err.status);
        }
      }
    }

    if (token) {
      load();
    }
    return () => {
      active = false;
    };
    // loader is a plain function from a service file, so it never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, key, attempt]);

  // Clears the error and loads again (the Reload button)
  function retry() {
    setError("");
    setData(null);
    setAttempt(attempt + 1);
  }

  // Loads again in the background (e.g. after a live update), without clearing the page
  function refresh() {
    setAttempt((count) => count + 1);
  }

  return { data: data, error: error, errorStatus: errorStatus, retry: retry, refresh: refresh, setData: setData };
}
