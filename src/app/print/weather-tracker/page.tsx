"use client";

/**
 * Printable: Weather & Sky Nature Tracker
 * Weekly weather log with cloud types, temperatures, and sky drawings for young observers.
 */

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function WeatherTrackerPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111", background: "#fff" }}>
      <div className="no-print" style={{ marginBottom: "1rem", padding: "0.75rem 1rem", background: "#f0fdf4", borderRadius: "8px", border: "1px solid #bbf7d0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold", color: "#166534" }}>🖨️ Weekly Weather &amp; Sky Observer Log</span>
        <button onClick={() => window.print()} style={{ padding: "0.4rem 1rem", background: "#16a34a", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Print Tracker</button>
      </div>

      <h1 style={{ fontSize: "22px", marginBottom: "4px" }}>🌤️ Weekly Weather &amp; Sky Journal</h1>
      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Look outside every day at the same time. Draw what the sky looks like, circle the weather symbols, and note how the air feels.
      </p>

      {/* 7 Day Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px", marginBottom: "1.5rem" }}>
        {DAYS.map((day) => (
          <div key={day} style={{ border: "2px solid #bae6fd", borderRadius: "8px", padding: "6px", background: "#f0f9ff", textAlign: "center" }}>
            <p style={{ fontSize: "11px", fontWeight: "bold", color: "#0369a1", margin: "0 0 6px 0" }}>{day.slice(0, 3)}</p>
            {/* Drawing box for sky */}
            <div style={{ height: "60px", background: "#fff", border: "1px dashed #7dd3fc", borderRadius: "4px", marginBottom: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: "9px", color: "#94a3b8" }}>Draw Sky</span>
            </div>
            {/* Weather symbols */}
            <div style={{ fontSize: "12px", display: "flex", justifyContent: "space-around", marginBottom: "4px" }}>
              <span>☀️</span>
              <span>⛅</span>
              <span>🌧️</span>
            </div>
            <div style={{ fontSize: "12px", display: "flex", justifyContent: "space-around", marginBottom: "6px" }}>
              <span>❄️</span>
              <span>💨</span>
              <span>⛈️</span>
            </div>
            {/* Temperature */}
            <p style={{ fontSize: "9px", color: "#475569", margin: "0 0 2px 0" }}>Temp: ___°</p>
            <p style={{ fontSize: "8px", color: "#64748b", margin: 0 }}>Hot / Mild / Cold</p>
          </div>
        ))}
      </div>

      {/* Cloud Guide & Questions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc" }}>
        <div>
          <h3 style={{ fontSize: "13px", fontWeight: "bold", margin: "0 0 6px 0", color: "#0f172a" }}>☁️ Cloud Spotter Guide:</h3>
          <ul style={{ fontSize: "12px", color: "#334155", margin: 0, paddingLeft: "16px", lineHeight: "1.6" }}>
            <li><strong>Cumulus:</strong> Fluffy, white cotton-like clouds on sunny days.</li>
            <li><strong>Stratus:</strong> Low, flat grey blanket across the whole sky.</li>
            <li><strong>Cirrus:</strong> High, wispy feather-like clouds in the blue sky.</li>
          </ul>
        </div>
        <div>
          <h3 style={{ fontSize: "13px", fontWeight: "bold", margin: "0 0 6px 0", color: "#0f172a" }}>🔬 Weekly Summary:</h3>
          <p style={{ fontSize: "12px", color: "#334155", margin: "0 0 4px 0" }}>Most common weather this week: ________________</p>
          <p style={{ fontSize: "12px", color: "#334155", margin: "0 0 4px 0" }}>Warmest day was: ________________</p>
          <p style={{ fontSize: "12px", color: "#334155", margin: 0 }}>Did you spot any rainbows? ________________</p>
        </div>
      </div>

      <div style={{ marginTop: "1.5rem", fontSize: "12px", color: "#999" }}>AdaptiveMinds · Weather &amp; Sky Journal · adaptiveminds.app</div>
    </div>
  );
}
