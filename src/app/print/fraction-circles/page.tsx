"use client";

/**
 * Printable: Fraction Circles Activity
 * Cut out and match fraction pieces to understand 1/2, 1/3, 1/4 and 1/6 of a whole circle.
 */

export default function FractionCirclesPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111", background: "#fff" }}>
      <div className="no-print" style={{ marginBottom: "1rem", padding: "0.75rem 1rem", background: "#fdf4ff", borderRadius: "8px", border: "1px solid #f5d0fe", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: "bold", color: "#86198f" }}>🖨️ Fraction Circles Cut &amp; Match</span>
        <button onClick={() => window.print()} style={{ padding: "0.4rem 1rem", background: "#a855f7", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>Print Circles</button>
      </div>

      <h1 style={{ fontSize: "22px", marginBottom: "4px" }}>🍕 Fraction Circles Exploration</h1>
      <p style={{ fontSize: "13px", color: "#555", marginBottom: "1.5rem" }}>
        Cut along the dotted lines to create fraction slices. Match pieces to discover which fractions make <strong>1 Whole</strong>!
      </p>

      {/* Grid of 4 fraction circles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem", marginBottom: "2rem" }}>
        {/* Whole */}
        <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
          <p style={{ fontSize: "14px", fontWeight: "bold", color: "#1f2937", margin: "0 0 8px 0" }}>1 Whole (1/1)</p>
          <div style={{ margin: "0 auto", width: "120px", height: "120px", borderRadius: "50%", background: "#e0f2fe", border: "3px solid #0284c7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "18px", color: "#0369a1" }}>
            1 Whole
          </div>
        </div>

        {/* Halves */}
        <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
          <p style={{ fontSize: "14px", fontWeight: "bold", color: "#1f2937", margin: "0 0 8px 0" }}>Halves (2 × 1/2)</p>
          <div style={{ margin: "0 auto", width: "120px", height: "120px", borderRadius: "50%", background: "#fef3c7", border: "3px solid #d97706", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: "2px", background: "#d97706", borderLeft: "2px dashed #b45309" }} />
            <span style={{ position: "absolute", top: "50%", left: "20%", transform: "translateY(-50%)", fontWeight: "bold", color: "#92400e" }}>1/2</span>
            <span style={{ position: "absolute", top: "50%", right: "20%", transform: "translateY(-50%)", fontWeight: "bold", color: "#92400e" }}>1/2</span>
          </div>
        </div>

        {/* Quarters */}
        <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
          <p style={{ fontSize: "14px", fontWeight: "bold", color: "#1f2937", margin: "0 0 8px 0" }}>Quarters (4 × 1/4)</p>
          <div style={{ margin: "0 auto", width: "120px", height: "120px", borderRadius: "50%", background: "#dcfce7", border: "3px solid #16a34a", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: "50%", width: "2px", background: "#16a34a", borderLeft: "2px dashed #15803d" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: "2px", background: "#16a34a", borderTop: "2px dashed #15803d" }} />
            <span style={{ position: "absolute", top: "25%", left: "25%", transform: "translate(-50%, -50%)", fontWeight: "bold", fontSize: "12px", color: "#166534" }}>1/4</span>
            <span style={{ position: "absolute", top: "25%", right: "25%", transform: "translate(50%, -50%)", fontWeight: "bold", fontSize: "12px", color: "#166534" }}>1/4</span>
            <span style={{ position: "absolute", bottom: "25%", left: "25%", transform: "translate(-50%, 50%)", fontWeight: "bold", fontSize: "12px", color: "#166534" }}>1/4</span>
            <span style={{ position: "absolute", bottom: "25%", right: "25%", transform: "translate(50%, 50%)", fontWeight: "bold", fontSize: "12px", color: "#166534" }}>1/4</span>
          </div>
        </div>

        {/* Thirds */}
        <div style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "12px", textAlign: "center" }}>
          <p style={{ fontSize: "14px", fontWeight: "bold", color: "#1f2937", margin: "0 0 8px 0" }}>Thirds (3 × 1/3)</p>
          <div style={{ margin: "0 auto", width: "120px", height: "120px", borderRadius: "50%", background: "#fae8ff", border: "3px solid #c026d3", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, height: "60px", left: "50%", width: "2px", background: "#c026d3", borderLeft: "2px dashed #a21caf" }} />
            <div style={{ position: "absolute", top: "60px", left: "50%", width: "55px", height: "2px", background: "#c026d3", transformOrigin: "left center", transform: "rotate(30deg)", borderTop: "2px dashed #a21caf" }} />
            <div style={{ position: "absolute", top: "60px", left: "50%", width: "55px", height: "2px", background: "#c026d3", transformOrigin: "left center", transform: "rotate(150deg)", borderTop: "2px dashed #a21caf" }} />
            <span style={{ position: "absolute", top: "35%", left: "30%", fontWeight: "bold", fontSize: "12px", color: "#86198f" }}>1/3</span>
            <span style={{ position: "absolute", top: "35%", right: "30%", fontWeight: "bold", fontSize: "12px", color: "#86198f" }}>1/3</span>
            <span style={{ position: "absolute", bottom: "20%", left: "50%", transform: "translateX(-50%)", fontWeight: "bold", fontSize: "12px", color: "#86198f" }}>1/3</span>
          </div>
        </div>
      </div>

      {/* Investigation Questions */}
      <div style={{ padding: "14px", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "10px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: "bold", margin: "0 0 8px 0" }}>🤔 Fraction Detective Questions:</h3>
        <ol style={{ fontSize: "13px", lineHeight: "1.8", margin: 0, paddingLeft: "20px" }}>
          <li>How many <strong>1/4</strong> pieces fit inside a <strong>1/2</strong> piece? (Answer: _____)</li>
          <li>Which is bigger: <strong>1/2</strong> or <strong>1/4</strong>? (Answer: _____)</li>
          <li>If you have <strong>2 thirds (2/3)</strong>, how many more thirds make a whole? (Answer: _____)</li>
        </ol>
      </div>

      <div style={{ marginTop: "1.5rem", fontSize: "12px", color: "#999" }}>AdaptiveMinds · Fraction Exploration · adaptiveminds.app</div>
    </div>
  );
}
