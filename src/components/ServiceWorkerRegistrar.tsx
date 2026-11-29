"use client";

/**
 * Registers the AdaptiveMinds service worker after the page loads.
 * Only runs in production or when NEXT_PUBLIC_SW_ENABLED=true.
 *
 * Handles:
 * - Registration and immediate update check on every load
 * - Listening for SW "sw-updated" messages and showing a refresh toast
 *
 * Safety: registration is silently skipped if the browser does not
 * support service workers or if the env flag is not set.
 */

import { useEffect, useState } from "react";

export default function ServiceWorkerRegistrar() {
  const [showUpdate, setShowUpdate] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator)
    ) return;

    // Respect explicit opt-in in development; always register in production
    if (
      process.env.NODE_ENV !== "production" &&
      process.env.NEXT_PUBLIC_SW_ENABLED !== "true"
    ) return;

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((reg) => {
        // Check for updates on every page load
        reg.update().catch(() => {});
      })
      .catch(() => {
        // Registration failure is non-fatal — app works fully online
      });

    // Listen for the SW telling us a new version has activated
    const handler = (event: MessageEvent) => {
      if (event.data?.type === "sw-updated") {
        setShowUpdate(true);
      }
    };
    navigator.serviceWorker.addEventListener("message", handler);
    return () => navigator.serviceWorker.removeEventListener("message", handler);
  }, []);

  if (!showUpdate) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        position: "fixed",
        bottom: "env(safe-area-inset-bottom, 0px)",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        marginBottom: "5rem",
        background: "#1f2937",
        color: "#fff",
        borderRadius: "1rem",
        padding: "0.75rem 1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
        fontSize: "0.875rem",
        fontWeight: 600,
        whiteSpace: "nowrap",
        maxWidth: "calc(100vw - 2rem)",
      }}
    >
      <span>✨ A new version is ready!</span>
      <button
        onClick={() => window.location.reload()}
        style={{
          background: "#6366f1",
          color: "#fff",
          border: "none",
          borderRadius: "0.5rem",
          padding: "0.375rem 0.75rem",
          fontWeight: 700,
          cursor: "pointer",
          fontSize: "0.8125rem",
        }}
      >
        Update now
      </button>
      <button
        onClick={() => setShowUpdate(false)}
        aria-label="Dismiss update notification"
        style={{
          background: "transparent",
          color: "#9ca3af",
          border: "none",
          cursor: "pointer",
          fontSize: "1rem",
          padding: "0.25rem",
          lineHeight: 1,
        }}
      >
        ✕
      </button>
    </div>
  );
}
