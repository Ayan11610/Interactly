// File: frontend/hooks/useLiveControl.js
// Purpose: The shared brain of the live control panel and the projector: loads the session
//          and its slides, keeps them up to date over Socket.IO (slide changes, people joining,
//          pause / end, answers), gets the PDF link if the presentation has one, moves between
//          slides and runs the activity buttons (start, close, add time).
// Screens: LC-01, LC-02, LC-03, POL-04, TF-04, QZ-04
// Diagram: class diagram (LiveSession.currentSlideId, LiveSession.synchronizeSession())

"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { useHostUpdates } from "@/hooks/useHostUpdates";
import { fetchLiveControl, showSlide, controlActivity } from "@/services/liveService";
import { fetchPdfUrl } from "@/services/presentationService";

// Returns the place (0, 1, 2 ...) of the slide on screen, or -1
function findCurrentIndex(live) {
  for (let index = 0; index < live.slides.length; index++) {
    if (live.slides[index].id === live.currentSlideId) {
      return index;
    }
  }
  return -1;
}

// sessionId comes from the URL. Returns the loaded data (null while loading) plus the actions.
export function useLiveControl(sessionId) {
  const { session: login } = useAuth();
  const { data, error, errorStatus, retry, refresh, setData } = useApiData((token) => fetchLiveControl(token, sessionId), sessionId);
  // changes goes up on every live update, so other cards on the page can reload too
  const [changes, setChanges] = useState(0);
  useHostUpdates(sessionId, () => {
    refresh();
    setChanges((count) => count + 1);
  });
  const [pdfUrl, setPdfUrl] = useState(null);
  const [moveError, setMoveError] = useState("");
  const [busy, setBusy] = useState(false);
  const token = login ? login.access_token : "";

  const hasPdf = data ? data.hasPdf : false;
  const presentationId = data ? data.session.presentationId : null;

  // Gets the signed PDF link once, if the presentation has a PDF
  useEffect(() => {
    if (hasPdf && token) {
      fetchPdfUrl(token, presentationId)
        .then(setPdfUrl)
        .catch((err) => setMoveError(err.message));
    }
  }, [hasPdf, presentationId, token]);

  // Puts slideId on screen
  async function goTo(slideId) {
    if (busy || !data || slideId === data.currentSlideId) {
      return;
    }
    setBusy(true);
    setMoveError("");
    try {
      setData(await showSlide(token, sessionId, slideId));
    } catch (err) {
      setMoveError(err.message);
    }
    setBusy(false);
  }

  // Runs an activity button ("start", "close", "lock", "show-results", "add-time") and keeps the new view
  async function runActivity(action) {
    setBusy(true);
    setMoveError("");
    try {
      setData(await controlActivity(token, sessionId, action));
    } catch (err) {
      setMoveError(err.message);
    }
    setBusy(false);
  }

  // Moves by change slides (-1 = previous, 1 = next) if there is one
  function step(change) {
    if (!data) {
      return;
    }
    const target = data.slides[findCurrentIndex(data) + change];
    if (target) {
      goTo(target.id);
    }
  }

  let index = -1;
  if (data) {
    index = findCurrentIndex(data);
  }

  return {
    data: data,
    error: error,
    errorStatus: errorStatus,
    changes: changes,
    retry: retry,
    setData: setData,
    pdfUrl: pdfUrl,
    moveError: moveError,
    busy: busy,
    index: index,
    goTo: goTo,
    runActivity: runActivity,
    goPrevious: () => step(-1),
    goNext: () => step(1),
  };
}
