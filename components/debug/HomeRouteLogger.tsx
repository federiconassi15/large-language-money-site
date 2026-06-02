"use client";

import { useEffect } from "react";

/** Debug instrumentation — verifies / (home) renders in browser */
export function HomeRouteLogger() {
  useEffect(() => {
    // #region agent log
    fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "48caf7",
      },
      body: JSON.stringify({
        sessionId: "48caf7",
        location: "HomeRouteLogger.tsx:mount",
        message: "Home page (/) rendered in browser",
        data: { pathname: window.location.pathname, href: window.location.href },
        timestamp: Date.now(),
        hypothesisId: "H-client-route",
        runId: "debug-initial",
      }),
    }).catch(() => {});
    // #endregion

    const stylesheets = Array.from(
      document.querySelectorAll('link[rel="stylesheet"]')
    ).map((el) => (el as HTMLLinkElement).href);
    const bodyStyles = window.getComputedStyle(document.body);
    const hero = document.querySelector("section");

    // #region agent log
    fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "48caf7",
      },
      body: JSON.stringify({
        sessionId: "48caf7",
        location: "HomeRouteLogger.tsx:styles",
        message: "Client style snapshot",
        data: {
          stylesheetCount: stylesheets.length,
          firstStylesheet: stylesheets[0] ?? null,
          bodyBg: bodyStyles.backgroundColor,
          bodyFont: bodyStyles.fontFamily,
          heroClass: hero?.className ?? null,
        },
        timestamp: Date.now(),
        hypothesisId: "H-css-not-loading",
        runId: "debug-verify",
      }),
    }).catch(() => {});
    // #endregion
  }, []);
  return null;
}
