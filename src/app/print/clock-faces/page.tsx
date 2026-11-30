"use client";

/**
 * Printable: Clock Faces Activity (Telling Time)
 * Reading hours and half hours, and drawing hour & minute hands.
 */

const CLOCK_ACTIVITIES = [
  { prompt: "Write the time shown on the clock:", hour: 3, minute: 0, draw: false },
  { prompt: "Write the time shown on the clock:", hour: 8, minute: 30, draw: false },
  { prompt: "Write the time shown on the clock:", hour: 11, minute: 0, draw: false },
  { prompt: "Draw the hands to show 7:00 (Seven o'clock):", hour: null, minute: null, draw: true },
  { prompt: "Draw the hands to show 4:30 (Half past four):", hour: null, minute: null, draw: true },
  { prompt: "Draw the hands to show 12:00 (Twelve o'clock):", hour: null, minute: null, draw: true },
];

function ClockDisplay({ hour, minute }: { hour: number | null; minute: number | null }) {
  const isDrawn = hour !== null && minute !== null;
  const minuteAngle = isDrawn ? (minute! / 60) * 360 : 0;
  const hourAngle = isDrawn ? ((hour! % 12) + minute! / 60) * 30 : 0;

  return (
    <div style={{ position: "relative", width: "110px", height: "110px", borderRadius: "50%", border: "4px solid #3b82f6", background: "#f8fafc", flexShrink: 0 }}>
      {/* 12, 3, 6, 9 markers */}
      <span style={{ position: "absolute", top: "4px", left: "50%", transform: "translateX(-50%)", fontSize: "12px", fontWeight: "bold" }}>12</span>
      <span style={{ position: "absolute", right: "6px", top: "50%", transform: "translateY(-50%)", fontSize: "12px", fontWeight: "bold" }}>3</span>
      <span style={{ position: "absolute", bottom: "4px", left: "50%", transform: "translateX(-50%)", fontSize: "12px", fontWeight: "bold" }}>6</span>
      <span style={{ position: "absolute", left: "6px", top: "50%", transform: "translateY(-50%)", fontSize: "12px", fontWeight: "bold" }}>9</span>
      <div style={{ position: "absolute", width: "8px", height: "8px", borderRadius: "50%", background: "#1e293b", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10 }} />

      {isDrawn && (
        <>
          {/* Hour hand */}
          <div
            style={{
              position: "absolute",
              width: "4px",
              height: "28px",
              background: "#1e293b",
              borderRadius: "2px",
              top: "27px",
              left: "53px",
              transformOrigin: "bottom center",
              transform: `rotate(${hourAngle}deg)`,
            }}
          />
          {/* Minute hand */}
          <div
            style={{
              position: "absolute",
              width: "2.5px",
              height: "42px",
              background: "#ef4444",
              borderRadius: "2px",
              top: "13px",
              left: "53.75px",
              transformOrigin: "bottom center",
              transform: `rotate(${minuteAngle}deg)`,
            }}
          />
        </>
      )}
    </div>
  );
}

export default function ClockFacesPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111", background: "#fff" }}>
      <div className="no-print" style={{ marginBottom: "1rem", padding: "0.75rem 1rem", background: "#eff6ff", borderRadius: "8px", border: "1px solid #bfdbfe", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold", color: "#1e40af" }}>🖨️ Telling Time Practice Sheet</span>
        <button onClick={() => window.print()} style={{ padding: "0.4rem 1rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Print Sheet</button>
      </div>

      <h1 style={{ fontSize: "22px", marginBottom: "4px" }}>🕒 Clock Faces &amp; Telling Time</h1>
      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Remember: The <strong>short hand</strong> points to the hour. The <strong>long hand</strong> points to the minutes (12 = o&apos;clock, 6 = half past).
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
        {CLOCK_ACTIVITIES.map((act, i) => (
          <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#ffffff" }}>
            <ClockDisplay hour={act.hour} minute={act.minute} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: "12px", fontWeight: "bold", color: "#64748b", margin: "0 0 4px 0" }}>Question {i + 1}</p>
              <p style={{ fontSize: "13px", color: "#0f172a", margin: "0 0 8px 0", lineHeight: 1.4 }}>{act.prompt}</p>
              {!act.draw ? (
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontSize: "13px", fontWeight: "bold" }}>Time:</span>
                  <div style={{ borderBottom: "2px solid #334155", width: "90px", height: "20px" }} />
                </div>
              ) : (
                <p style={{ fontSize: "11px", color: "#64748b", margin: 0 }}>Draw short hour &amp; long minute hand above</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "2rem", padding: "12px", border: "2px dashed #94a3b8", borderRadius: "10px" }}>
        <p style={{ fontSize: "13px", fontWeight: "bold", color: "#334155", margin: "0 0 4px 0" }}>🌟 Challenge Question:</p>
        <p style={{ fontSize: "13px", color: "#475569", margin: "0 0 12px 0" }}>If lunch starts at 12:00 and lasts for 30 minutes, what time does lunch end?</p>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "13px", fontWeight: "bold" }}>My Answer:</span>
          <div style={{ borderBottom: "2px solid #334155", width: "120px", height: "20px" }} />
        </div>
      </div>

      <div style={{ marginTop: "1.5rem", fontSize: "12px", color: "#999" }}>AdaptiveMinds · Telling Time · adaptiveminds.app</div>
    </div>
  );
}
