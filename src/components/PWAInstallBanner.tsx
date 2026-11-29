"use client";

/**
 * PWAInstallBanner — shown to parents/teachers when the app is installable as a PWA.
 * Provides device-specific instructions and a native install prompt where available.
 * Only shown once per session; dismissed state persists in sessionStorage.
 */

import { useEffect, useState } from "react";

type Platform = "ios" | "android" | "desktop" | null;

function detectPlatform(): Platform {
  if (typeof window === "undefined") return null;
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua) && !(window as unknown as { MSStream: unknown }).MSStream) return "ios";
  if (/android/i.test(ua)) return "android";
  return "desktop";
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    // iOS standalone check
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export default function PWAInstallBanner() {
  const [show, setShow] = useState(false);
  const [platform, setPlatform] = useState<Platform>(null);
  const [installPrompt, setInstallPrompt] = useState<Event & { prompt: () => Promise<void> } | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // Don't show if already installed as PWA
    if (isStandalone()) return;
    // Don't show if already dismissed this session
    if (sessionStorage.getItem("pwa-banner-dismissed")) return;

    const p = detectPlatform();
    setPlatform(p);
    setShow(true);

    // Capture Android/Desktop install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as Event & { prompt: () => Promise<void> });
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  function dismiss() {
    sessionStorage.setItem("pwa-banner-dismissed", "1");
    setShow(false);
  }

  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    dismiss();
  }

  if (!show) return null;

  return (
    <div
      role="complementary"
      aria-label="Install AdaptiveMinds app"
      className="fixed bottom-20 right-4 z-50 w-72 rounded-3xl border-2 border-brand-200 bg-white p-4 shadow-xl lg:bottom-6"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">📲</span>
          <div>
            <p className="text-sm font-extrabold text-gray-900">Install AdaptiveMinds</p>
            <p className="text-xs text-gray-500">Add to your home screen — works offline!</p>
          </div>
        </div>
        <button
          onClick={dismiss}
          aria-label="Dismiss install banner"
          className="flex-shrink-0 rounded-full p-1 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      {/* Android/Desktop: native install button */}
      {installPrompt && (
        <button
          onClick={install}
          className="mt-3 w-full rounded-2xl bg-brand-600 py-2.5 text-sm font-extrabold text-white hover:bg-brand-700"
        >
          Install now
        </button>
      )}

      {/* iOS: manual instructions */}
      {platform === "ios" && !installPrompt && (
        <div className="mt-3">
          <button
            onClick={() => setExpanded((x) => !x)}
            className="text-xs font-bold text-brand-600 hover:underline"
            aria-expanded={expanded}
          >
            {expanded ? "▲ Hide steps" : "▼ How to install on iPhone / iPad"}
          </button>
          {expanded && (
            <ol className="mt-2 space-y-1 text-xs text-gray-700 leading-relaxed list-none">
              <li>1. Tap the <strong>Share</strong> button <span aria-hidden="true">⎙</span> at the bottom of Safari.</li>
              <li>2. Scroll down and tap <strong>&ldquo;Add to Home Screen&rdquo;</strong>.</li>
              <li>3. Tap <strong>Add</strong> — the app icon will appear on your home screen.</li>
            </ol>
          )}
        </div>
      )}

      {/* Generic (desktop) instruction */}
      {platform === "desktop" && !installPrompt && (
        <p className="mt-2 text-xs text-gray-500">
          In Chrome or Edge, look for the install icon <span aria-hidden="true">⊕</span> in your browser&apos;s address bar.
        </p>
      )}
    </div>
  );
}
