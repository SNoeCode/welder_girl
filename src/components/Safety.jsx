import { useState } from "react";
import { safetyTopics } from "../data/index.js";

export default function Safety() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <p className="section-title">🛡️ Safety Guides</p>
      <div className="danger-banner">⚠️ Complete your PPE checklist BEFORE touching any equipment. No exceptions.</div>

      {safetyTopics.map((s, i) => (
        <div
          key={i}
          className={`card expandable${expanded === i ? " expanded" : ""}`}
          onClick={() => setExpanded(expanded === i ? null : i)}
        >
          <div className="card-header-row">
            <div className="safety-header-left">
              <span className="safety-icon">{s.icon}</span>
              <div>
                <span className={`level-pill level-${s.level.toLowerCase()}`}>{s.level}</span>
                <div className="card-title">{s.title}</div>
              </div>
            </div>
            <span className="expand-arrow">{expanded === i ? "▲" : "▼"}</span>
          </div>
          {expanded === i && <p className="card-desc">{s.desc}</p>}
        </div>
      ))}
    </div>
  );
}
