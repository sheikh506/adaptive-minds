/**
 * AdaptiveMinds — Capacitor configuration
 *
 * Install Capacitor before using this file:
 *   npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android \
 *               @capacitor/status-bar @capacitor/splash-screen
 *
 * The app shell (capacitor-shell/index.html) is a minimal branded loading screen.
 * All real content is served from the production Next.js backend via server.url.
 *
 * IMPORTANT: Change server.url to your custom domain before App Store submission.
 * App Store review rejects apps that point to Vercel preview URLs.
 *
 * Setup:
 *   npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android \
 *               @capacitor/status-bar @capacitor/splash-screen
 *   npx cap add ios
 *   npx cap add android
 *   npx cap sync
 *   npx cap open ios       (macOS + Xcode required)
 *   npx cap open android   (Android Studio required)
 */
/** @type {import("@capacitor/cli").CapacitorConfig} */
const config = /** @type {any} */ ({
  appId: "com.adaptiveminds.app",
  appName: "AdaptiveMinds",
  webDir: "capacitor-shell",

  // ── Remote server — all navigation goes to the live backend ──────────────
  server: {
    // TODO: replace with your custom domain before store submission
    url: "https://adaptive-minds-seven.vercel.app",
    cleartext: false, // HTTPS only
    allowNavigation: [
      "adaptive-minds-seven.vercel.app",
      // OAuth providers
      "*.googleapis.com",
      "accounts.google.com",
      "github.com",
      "*.github.com",
      // Avatar CDNs
      "avatars.githubusercontent.com",
      "lh3.googleusercontent.com",
    ],
  },

  // ── iOS ───────────────────────────────────────────────────────────────────
  ios: {
    // Matches the theme colour in the manifest
    backgroundColor: "#fff9ec",
    // Let WKWebView scroll with the page; insets are handled by safe-area CSS
    contentInset: "automatic",
    scrollEnabled: true,
    // Use the modern WebKit engine on all devices
    limitsNavigationsToAppBoundDomains: true,
  },

  // ── Android ──────────────────────────────────────────────────────────────
  android: {
    backgroundColor: "#fff9ec",
    // Disallow mixed HTTP content on Android
    allowMixedContent: false,
    // Required for the Web Audio API to work when the device is in silent mode
    initialFocus: true,
  },

  // ── Plugins ───────────────────────────────────────────────────────────────
  plugins: {
    SplashScreen: {
      // Show branded splash for 2 s then fade out; the WebView renders behind it
      launchShowDuration: 2000,
      launchAutoHide: true,
      launchFadeOutDuration: 400,
      backgroundColor: "#fff9ec",
      // Android: crop-to-fill the launch icon
      androidScaleType: "CENTER_CROP",
      // iOS: use the splash images declared in layout.tsx
      showSpinner: false,
      // Prevent a flash of white before the WebView paints
      splashFullScreen: true,
      splashImmersive: false,
    },

    StatusBar: {
      // Match the brand purple header
      style: "LIGHT",        // white icons on coloured background
      backgroundColor: "#6366f1",
      overlaysWebView: false,
    },

    // Keyboard: push content up rather than overlapping it
    Keyboard: {
      resize: "body",
      resizeOnFullScreen: true,
    },
  },
});

export default config;
