export default function Safety({ styles, safetyTopics }) {
  return (
    <div>
      <p style={styles.sectionTitle}>🛡️ Safety Guides</p>

      <div style={{ background: "#1a0000", border: "2px solid #ff4444", borderRadius: 8, padding: 14, marginBottom: 16, fontSize: 13 }}>
        ⚠️ <strong style={{ color: "#ff4444" }}>ALWAYS</strong> complete your PPE checklist before touching any equipment. Safety is not optional.
      </div>

      {safetyTopics.map((s, i) => (
        <div key={i} style={styles.cardHighlight}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 24 }}>{s.icon}</span>
            <div>
              <div style={styles.pill(s.level)}>{s.level}</div>
              <div style={{ fontWeight: 800, fontSize: 16, marginTop: 2 }}>{s.title}</div>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#c8b8a8", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
}
