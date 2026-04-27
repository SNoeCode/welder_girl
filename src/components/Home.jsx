export default function Home({ navigate }) {
  const quickLinks = [
    { tab: "curriculum", icon: "📋", title: "Weekly Curriculum", sub: "18-week breakdown with topics" },
    { tab: "safety",     icon: "🛡️", title: "Safety Guides",     sub: "PPE, hazards, procedures" },
    { tab: "terms",      icon: "📖", title: "Welding Glossary",   sub: "25+ terms with definitions" },
    { tab: "ai",         icon: "🤖", title: "AI Welder Buddy",    sub: "Ask me anything — I know welding" },
    { tab: "quiz",       icon: "✅", title: "Practice Quiz",      sub: "12 questions, scored & reviewed" },
    { tab: "math",       icon: "📐", title: "Welding Math",       sub: "Formulas, examples & calculations" },
    { tab: "checklist",  icon: "🧰", title: "Supplies Checklist", sub: "PPE, tools, Day 1 essentials" },
  ];

  return (
    <div>
      <div className="hero-card">
        <div className="hero-icon">🔥</div>
        <div className="hero-date">STARTS MAY 4TH</div>
        <div className="hero-sub">TCAT Union County · Day Class · Welding Technology</div>
        <div className="badge-row">
          <span className="badge">18 Weeks</span>
          <span className="badge">SMAW + MIG + TIG</span>
          <span className="badge">Cert Track</span>
        </div>
      </div>

      <p className="section-title">Quick Access</p>
      {quickLinks.map(item => (
        <div key={item.tab} className="nav-card" onClick={() => navigate(item.tab)}>
          <div className="nav-card-icon">{item.icon}</div>
          <div className="nav-card-text">
            <div className="nav-card-title">{item.title}</div>
            <div className="nav-card-sub">{item.sub}</div>
          </div>
          <div className="nav-card-arrow">›</div>
        </div>
      ))}
    </div>
  );
}
