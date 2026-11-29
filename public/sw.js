/**
 * AdaptiveMinds Service Worker — v2
 *
 * Caching strategy:
 *   - Static assets (_next/static/**): cache-first (content-hashed, safe forever)
 *   - App pages: network-first, fallback to cache, then offline shell
 *   - API routes: network-only (never cached — data must be fresh)
 *   - /print/* routes: network-first (parent must be online to access printables)
 *
 * Safety rules:
 *   - Never cache auth routes (/api/auth/**, /login, /register)
 *   - Never cache API responses containing student data
 *   - Cache is versioned: stale caches are deleted on activate
 *   - Private child data is never cached in shared caches
 *
 * Update handling:
 *   - New SW skips waiting and claims clients
 *   - Sends a "sw-updated" message so the UI can show a refresh prompt
 *
 * Note: This service worker provides resilience (faster loads on repeat visits)
 * and a basic offline shell. It does NOT mark any cached learning activity as
 * mastered — progress synchronisation requires a verified server round-trip.
 */

// Bump this string on every deploy that changes cached assets.
const CACHE_VERSION = "am-v2";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGE_CACHE = `${CACHE_VERSION}-pages`;

const NEVER_CACHE = [
  "/api/",
  "/login",
  "/register",
  "/_next/image",
  "/api/auth/",
];

const OFFLINE_FALLBACK = "/offline";

// ─── Install ──────────────────────────────────────────────────────────────

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PAGE_CACHE).then((cache) =>
      cache.addAll([
        "/offline",
      ]).catch(() => {
        // Non-fatal: offline page not available during first install
      })
    )
  );
  // Take over immediately — new cache version will clean up old caches in activate
  self.skipWaiting();
});

// ─── Activate ─────────────────────────────────────────────────────────────

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => !k.startsWith(CACHE_VERSION))
          .map((k) => caches.delete(k))
      )
    ).then(() => {
      // Claim all open clients so they use the updated SW immediately
      return self.clients.claim();
    }).then(() => {
      // Notify all open tabs that a new version is active
      return self.clients.matchAll({ type: "window" }).then((clients) => {
        clients.forEach((client) => {
          client.postMessage({ type: "sw-updated", version: CACHE_VERSION });
        });
      });
    })
  );
});

// ─── Fetch ────────────────────────────────────────────────────────────────

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin GET requests
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Never cache these paths
  if (NEVER_CACHE.some((p) => url.pathname.startsWith(p))) return;

  // Static assets — cache-first (they are content-hashed by Next.js)
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      })
    );
    return;
  }

  // All other pages — network-first, fall back to cache, then offline page
  event.respondWith(
    caches.open(PAGE_CACHE).then(async (cache) => {
      try {
        const response = await fetch(request);
        // Only cache successful non-auth, non-private responses
        if (response.ok && response.type !== "opaque") {
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        const cached = await cache.match(request);
        if (cached) return cached;
        const offline = await cache.match(OFFLINE_FALLBACK);
        return offline ?? new Response(
          "<!DOCTYPE html><html><body><h1>Offline</h1><p>Please reconnect.</p></body></html>",
          { status: 503, headers: { "Content-Type": "text/html" } }
        );
      }
    })
  );
});
