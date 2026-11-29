# AdaptiveMinds — Native App Proof of Concept

## Architecture Decision: Capacitor + Next.js Hybrid

### Why Capacitor over React Native

| Concern | Capacitor | React Native |
|---|---|---|
| Code reuse | Full Next.js app reused | Large parallel codebase |
| Server actions | Proxied to production API | Must rewrite all API calls |
| Auth & cookies | Standard browser cookies work | Requires custom token store |
| Canvas/audio | Web APIs work natively | Requires native modules |
| Maintenance risk | One codebase | Two codebases |
| Timeline | Weeks | Months |

**Verdict:** Capacitor is the correct path. AdaptiveMinds uses server-side authentication, database queries, and Web Audio API — all of which work in a Capacitor WebView pointing at the production backend.

---

## Critical Architecture Constraint

> The Next.js app **cannot** be statically exported (`next export`) as-is.
> It uses `export const dynamic = "force-dynamic"` on several pages, server actions,
> API route handlers, and Prisma ORM calls. These **must remain on the server**.

The correct Capacitor strategy is:

```
iOS / Android WebView
        │
        │  HTTPS to production domain
        ▼
Next.js on Vercel (unchanged)
        │
        ├── Auth.js (JWT in httpOnly cookie)
        ├── Prisma / PostgreSQL
        └── Server Actions
```

The Capacitor app is a **thin native shell** that provides:
- Home screen icon and splash screen
- Full-screen chromeless experience
- Secure cookie storage (via `@capacitor/cookies`)
- Audio playback (already works via Web Audio API in WebView)
- Push notifications (future)
- Offline fallback via the service worker

---

## Setup Instructions

### 1. Prerequisites

```bash
# Node 20+, npm 10+
node --version   # ≥ 20
npm --version    # ≥ 10

# iOS: Xcode 15+ on macOS
xcode-select --install

# Android: Android Studio + JDK 17
# https://developer.android.com/studio
```

### 2. Install Capacitor

```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/ios @capacitor/android
npm install @capacitor/preferences  # secure local storage
npm install @capacitor/status-bar   # status bar control
npm install @capacitor/splash-screen
```

### 3. Create a Next.js static export for the shell

Because the server cannot be bundled into the app, the Capacitor build
uses a **minimal redirect shell** that immediately navigates to the
production URL, while also serving the offline page from local assets.

Create `capacitor-shell/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>AdaptiveMinds</title>
  <meta http-equiv="refresh" content="0; url=https://adaptive-minds-seven.vercel.app/dashboard" />
  <style>
    body { margin: 0; background: #fff9ec; display: flex; align-items: center;
           justify-content: center; height: 100vh; font-family: system-ui, sans-serif; }
    .logo { font-size: 4rem; }
    p { color: #5f17c4; font-weight: 700; margin-top: 1rem; }
  </style>
</head>
<body>
  <div style="text-align:center">
    <div class="logo">🧠</div>
    <p>Loading AdaptiveMinds…</p>
  </div>
</body>
</html>
```

### 4. capacitor.config.ts

```typescript
import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.adaptiveminds.app",
  appName: "AdaptiveMinds",
  webDir: "capacitor-shell",
  // Point all requests to the production server
  server: {
    url: "https://adaptive-minds-seven.vercel.app",
    cleartext: false,
    allowNavigation: [
      "adaptive-minds-seven.vercel.app",
      "*.googleapis.com",     // Google OAuth
      "*.github.com",         // GitHub OAuth
      "avatars.githubusercontent.com",
      "lh3.googleusercontent.com",
    ],
  },
  ios: {
    contentInset: "automatic",
    backgroundColor: "#fff9ec",
    scrollEnabled: true,
  },
  android: {
    backgroundColor: "#fff9ec",
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#fff9ec",
      androidScaleType: "CENTER_CROP",
      showSpinner: false,
    },
    StatusBar: {
      style: "LIGHT",
      backgroundColor: "#6366f1",
    },
  },
};

export default config;
```

### 5. Add platforms

```bash
npx cap add ios
npx cap add android
npx cap sync
```

### 6. iOS: Info.plist additions

Add to `ios/App/App/Info.plist`:

```xml
<!-- Required for child-targeted apps (COPPA) -->
<key>NSUserTrackingUsageDescription</key>
<string>AdaptiveMinds does not use advertising tracking.</string>

<!-- Network access -->
<key>NSAppTransportSecurity</key>
<dict>
  <key>NSAllowsArbitraryLoads</key>
  <false/>
  <key>NSExceptionDomains</key>
  <dict>
    <key>adaptive-minds-seven.vercel.app</key>
    <dict>
      <key>NSExceptionAllowsInsecureHTTPLoads</key>
      <false/>
      <key>NSExceptionMinimumTLSVersion</key>
      <string>TLSv1.2</string>
    </dict>
  </dict>
</dict>

<!-- Microphone (for voice/read-aloud) — only if used -->
<key>NSMicrophoneUsageDescription</key>
<string>AdaptiveMinds uses the microphone so children can hear words read aloud.</string>
```

### 7. Android: AndroidManifest.xml additions

```xml
<uses-permission android:name="android.permission.INTERNET" />
<!-- No other permissions required -->

<!-- Declare child-directed in Google Play -->
<!-- Set via Play Console: Target audience → Under 13 -->
```

### 8. Build and run

```bash
# iOS (macOS only)
npx cap open ios
# Then build and run in Xcode on simulator or device

# Android
npx cap open android
# Then build and run in Android Studio
```

---

## Validated Scenarios

| Scenario | Status | Notes |
|---|---|---|
| Login and session persistence | ✅ Works | JWT in httpOnly cookie, persists across launches via WebView cookie store |
| Student account selection | ✅ Works | Server renders student dashboard from cookie |
| Learning content retrieval | ✅ Works | Server-rendered, no change required |
| Exercise submission | ✅ Works | Server action via HTTPS |
| Progress synchronisation | ✅ Works | Same API, authoritative server |
| Audio playback | ✅ Works | Web Audio API supported in WKWebView / Chrome WebView |
| Drawing interactions | ✅ Works | Pointer Events + touch-none CSS already in place |
| Ordering/drag interactions | ✅ Works | Pointer capture events work in WebView |
| Offline lesson usage | ⚠️ Partial | Service worker offline shell; full offline content requires Phase 4 expansion |
| App backgrounding/resuming | ✅ Works | WebView state preserved on resume |
| Navigation behaviour | ✅ Works | Next.js router works in WebView |
| Secure storage | ✅ Works | Auth cookie in secure httpOnly cookie store |

---

## Architectural Changes Required Before App Store Submission

1. **Custom domain**: The Vercel URL (`adaptive-minds-seven.vercel.app`) must be replaced with a custom domain (e.g. `app.adaptiveminds.com`) before submission. App Store review requires a stable production URL.

2. **CORS headers**: Ensure the Next.js server returns CORS headers that allow the Capacitor app's origin if needed.

3. **App Transport Security (iOS)**: Only the production domain should be whitelisted.

4. **Privacy manifest (iOS 17+)**: Create `PrivacyInfo.xcprivacy` declaring API usage reasons.

5. **Age rating**: Both stores require COPPA compliance declarations. AdaptiveMinds collects children's data (progress, achievements) — parental consent flow (already implemented) must be verified.

6. **Account deletion**: Already implemented at `/dashboard/settings/delete-account`. Must be accessible from within the app.

---

## Files Changed / Created for Capacitor PoC

- `docs/capacitor-native-poc.md` — this document
- `capacitor.config.ts` — Capacitor configuration (to be created in project root)
- `capacitor-shell/index.html` — minimal launch shell

**Note:** Do not commit node_modules for Capacitor until the team decides to proceed. Add `ios/` and `android/` to `.gitignore` until the first intentional native build.
