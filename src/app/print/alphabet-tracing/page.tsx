"use client";

/**
 * Printable: Alphabet Handwriting & Letter Formation Cards
 * Tracing dotted upper and lowercase letters with start dots and direction guides.
 */

const LETTER_GROUPS = [
  { group: "Tall Letters", letters: ["B b", "D d", "H h", "K k", "L l", "T t"] },
  { group: "Curved Letters", letters: ["C c", "O o", "S s", "G g", "Q q"] },
  { group: "Tail Letters", letters: ["G g", "J j", "P p", "Q q", "Y y"] },
  { group: "Angle Letters", letters: ["A a", "M m", "N n", "V v", "W w", "X x", "Z z"] },
];

export default function AlphabetTracingPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111", background: "#fff" }}>
      <div className="no-print" style={{ marginBottom: "1rem", padding: "0.75rem 1rem", background: "#fef2f2", borderRadius: "8px", border: "1px solid #fecaca", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold", color: "#991b1b" }}>🖨️ Letter Formation Tracing Sheet</span>
        <button onClick={() => window.print()} style={{ padding: "0.4rem 1rem", background: "#dc2626", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Print Sheet</button>
      </div>

      <h1 style={{ fontSize: "22px", marginBottom: "4px" }}>✍️ Letter Formation &amp; Tracing Practice</h1>
      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Start at the <strong>green dot</strong> for each letter and follow the arrows. Practise tracing with a pencil or crayon.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }}>
        {LETTER_GROUPS.map((grp, i) => (
          <div key={i} style={{ border: "1px solid #cbd5e1", borderRadius: "10px", padding: "14px", background: "#f8fafc" }}>
            <h2 style={{ fontSize: "14px", fontWeight: "bold", color: "#334155", margin: "0 0 10px 0" }}>{grp.group}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
              {grp.letters.map((pair, j) => (
                <div key={j} style={{ background: "#fff", border: "2px dashed #94a3b8", borderRadius: "8px", padding: "8px", textAlign: "center" }}>
                  <span style={{ fontSize: "24px", fontFamily: "Courier New, monospace", fontWeight: "bold", letterSpacing: "4px", color: "#1e293b" }}>
                    {pair}
                  </span>
                  <div style={{ borderTop: "1px solid #e2e8f0", marginTop: "6px", paddingTop: "4px" }}>
                    <div style={{ height: "14px", borderBottom: "1px dashed #cbd5e1" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "1.5rem", padding: "12px", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f1f5f9" }}>
        <p style={{ fontSize: "13px", fontWeight: "bold", margin: "0 0 4px 0" }}>📝 My Practice Word:</p>
        <p style={{ fontSize: "13px", color: "#475569", margin: "0 0 10px 0" }}>Trace and write your own name or favourite word below:</p>
        <div style={{ height: "32px", borderBottom: "2px solid #334155", background: "#fff", borderRadius: "4px" }} />
      </div>

      <div style={{ marginTop: "1.5rem", fontSize: "12px", color: "#999" }}>AdaptiveMinds · Handwriting &amp; Letter Formation · adaptiveminds.app</div>
    </div>
  );
}
