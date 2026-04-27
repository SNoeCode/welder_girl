export default function MathGuide({ styles, mathTopics }) {
  return (
    <div>
      <p style={styles.sectionTitle}>📐 Welding Math</p>

      <div style={{ ...styles.card, background: "#0a0a1a", border: "1px solid #4466ff44", marginBottom: 16, fontSize: 13, color: "#aab0cc" }}>
        💡 Welding math covers layout, fit-up, bending, and joint calculations. Learn the formulas — the tests will use them.
      </div>

      {mathTopics.map((m, i) => (
        <div key={i} style={styles.cardHighlight}>
          <div style={{ fontWeight: 800, fontSize: 16, color: "#ff8c44", marginBottom: 6 }}>{m.title}</div>

          <div style={{ background: "#0a0a0a", border: "1px solid #333", borderRadius: 6, padding: "8px 12px", fontFamily: "monospace", fontSize: 13, color: "#44aaff", marginBottom: 8 }}>
            {m.formula}
          </div>

          <p style={{ fontSize: 13, color: "#a0826a", margin: 0 }}>{m.desc}</p>
        </div>
      ))}
    </div>
  );
}
