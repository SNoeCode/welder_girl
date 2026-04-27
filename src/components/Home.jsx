export default function Home({ styles, setActiveTab }) {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #1a0800, #2d1500)", border: "2px solid #ff6b00", borderRadius: 12, padding: 20, marginBottom: 20, textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>🔥</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#ff6b00", letterSpacing: 2 }}>STARTS MAY 4TH</div>
        <div style={{ fontSize: 13, color: "#a0826a", marginTop: 4 }}>TCAT Union County · Day Class · Welding Tech</div>
        <div style={{ marginTop: 16, display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <span style={styles.sparkBadge}>18 Weeks</span>
          <span style={styles.sparkBadge}>SMAW + MIG + TIG</span>
          <span style={styles.sparkBadge}>Cert Track</span>
        </div>
      </div>

      <p style={styles.sectionTitle}>Quick Access</p>
      {[
        { tab: "curriculum", icon: "📋", title: "Weekly Curriculum", sub: "18-week class breakdown" },
        { tab: "safety", icon: "🛡️", title: "Safety Guides", sub: "PPE, hazards, procedures" },
        { tab: "terms", icon: "📖", title: "Welding Terms", sub: "Definitions & glossary" },
        { tab: "ai", icon: "🤖", title: "AI Welder Buddy", sub: "Ask me anything" },
        { tab: "quiz", icon: "✅", title: "Practice Quiz", sub: "Test your knowledge" },
        { tab: "math", icon: "📐", title: "Welding Math", sub: "Formulas & calculations" },
        { tab: "checklist", icon: "🧰", title: "Supplies Checklist", sub: "What to buy & bring" },
      ].map(item => (
        <div key={item.tab} style={{ ...styles.cardHighlight, display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => setActiveTab(item.tab)}>
          <div style={{ fontSize: 28 }}>{item.icon}</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: 1 }}>{item.title}</div>
            <div style={{ fontSize: 12, color: "#a0826a" }}>{item.sub}</div>
          </div>
          <div style={{ marginLeft: "auto", color: "#ff6b00", fontSize: 18 }}>›</div>
        </div>
      ))}
    </div>
  );
}
