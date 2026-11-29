/**
 * Offline fallback page — shown by the service worker when the network
 * is unavailable and no cached version of the requested page exists.
 * This page is served as a standalone HTML document (outside the dashboard
 * layout) so the service worker can cache and serve it even when the app
 * shell is unavailable.
 */

export const metadata = {
  title: "AdaptiveMinds — Offline",
};

export default function OfflinePage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        fontFamily: '"Nunito", "Segoe UI", Arial, sans-serif',
        background: "linear-gradient(135deg, #f6f0ff 0%, #fff9ec 60%, #fdf4ff 100%)",
      }}
    >
      <div
        style={{
          maxWidth: 440,
          width: "100%",
          background: "#fff",
          borderRadius: 28,
          padding: "2.5rem 2rem",
          textAlign: "center",
          boxShadow: "0 8px 32px rgba(99,102,241,0.12)",
          border: "3px solid #ebe0ff",
        }}
      >
        {/* Sleeping cloud character */}
        <div style={{ fontSize: "5rem", lineHeight: 1, marginBottom: "0.5rem" }}>
          ☁️
        </div>
        <div style={{ fontSize: "3rem", lineHeight: 1, marginBottom: "1rem" }}>
          😴
        </div>

        <h1
          style={{
            fontSize: "1.75rem",
            margin: "0 0 0.5rem",
            color: "#3b1277",
            fontWeight: 900,
            letterSpacing: "-0.01em",
          }}
        >
          You&rsquo;re offline!
        </h1>

        <p
          style={{
            color: "#6b7280",
            lineHeight: 1.7,
            margin: "0 0 0.5rem",
            fontSize: "1rem",
          }}
        >
          The internet went for a little nap too.
        </p>
        <p
          style={{
            color: "#6b7280",
            lineHeight: 1.7,
            margin: "0 0 2rem",
            fontSize: "0.9rem",
          }}
        >
          Ask a grown-up to check the Wi-Fi or mobile data, then try again.
        </p>

        {/* Friendly tips for kids */}
        <div
          style={{
            background: "#f6f0ff",
            borderRadius: 16,
            padding: "1rem",
            marginBottom: "1.5rem",
            textAlign: "left",
          }}
        >
          <p
            style={{
              fontSize: "0.8125rem",
              color: "#5f17c4",
              fontWeight: 800,
              margin: "0 0 0.5rem",
            }}
          >
            While you wait, you could…
          </p>
          <ul
            style={{
              margin: 0,
              padding: "0 0 0 1.25rem",
              color: "#4c149d",
              fontSize: "0.8125rem",
              lineHeight: 1.8,
            }}
          >
            <li>📖 Read a book</li>
            <li>🎨 Draw a picture</li>
            <li>🧩 Play with building blocks</li>
            <li>🌿 Go outside for a walk</li>
          </ul>
        </div>

        <a
          href="/dashboard"
          style={{
            display: "inline-block",
            padding: "0.875rem 2.25rem",
            fontSize: "1rem",
            fontWeight: 800,
            background: "linear-gradient(135deg, #8b45f7, #6366f1)",
            color: "#fff",
            borderRadius: 16,
            textDecoration: "none",
            boxShadow: "0 4px 0 0 rgba(91,33,200,0.3)",
          }}
        >
          Try again 🚀
        </a>
      </div>
    </div>
  );
}
