export default function Terms({
  styles,
  terms,
  expandedTerm,
  setExpandedTerm
}) {
  return (
    <div>
      <p style={styles.sectionTitle}>📖 Welding Glossary</p>

      <input
        style={{ ...styles.input, marginBottom: 14 }}
        placeholder="🔍  Search terms..."
      />

      {terms.map((t, i) => (
        <div
          key={i}
          style={{
            ...styles.card,
            cursor: "pointer",
            borderColor: expandedTerm === i ? "#ff6b00" : "#2a2a2a"
          }}
          onClick={() => setExpandedTerm(expandedTerm === i ? null : i)}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 800, fontSize: 16, color: "#ff8c44" }}>{t.term}</span>
            <span style={{ color: "#ff6b00" }}>{expandedTerm === i ? "▲" : "▼"}</span>
          </div>

          {expandedTerm === i && (
            <p style={{ margin: "10px 0 0", fontSize: 14, color: "#c8b8a8", lineHeight: 1.6 }}>
              {t.def}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
