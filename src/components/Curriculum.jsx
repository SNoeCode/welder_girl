export default function Curriculum({
  styles,
  weeklyUnits,
  expandedWeek,
  setExpandedWeek,
  setActiveTab
}) {
  return (
    <div>
      <p style={styles.sectionTitle}>📋 18-Week Curriculum</p>

      <div style={{ ...styles.card, background: "#0d1a0d", border: "1px solid #1a4a1a", marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "#4aaa4a" }}>✓ TCAT Welding Technology Program — Union County Campus</div>
        <div style={{ fontSize: 11, color: "#6a8a6a", marginTop: 4 }}>Tap a unit to expand topics & learning objectives</div>
      </div>

      {weeklyUnits.map((unit, i) => (
        <div
          key={i}
          style={{ ...styles.card, cursor: "pointer", borderColor: expandedWeek === i ? "#ff6b00" : "#2a2a2a" }}
          onClick={() => setExpandedWeek(expandedWeek === i ? null : i)}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 11, color: "#ff6b00", fontWeight: 700, letterSpacing: 1 }}>{unit.week}</div>
              <div style={{ fontSize: 17, fontWeight: 800, marginTop: 2 }}>{unit.title}</div>
            </div>
            <div style={{ color: "#ff6b00", fontSize: 20, transform: expandedWeek === i ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>›</div>
          </div>

          {expandedWeek === i && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #333" }}>
              {unit.topics.map((t, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ff6b00", flexShrink: 0 }} />
                  <span style={{ fontSize: 14 }}>{t}</span>
                </div>
              ))}

              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button style={styles.btn} onClick={e => { e.stopPropagation(); setActiveTab("quiz"); }}>Practice Quiz</button>
                <button style={styles.btnOutline} onClick={e => { e.stopPropagation(); setActiveTab("ai"); }}>Ask AI</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
