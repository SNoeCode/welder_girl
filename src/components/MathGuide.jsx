import { useState } from "react";
import { mathTopics } from "../data/index.js";

export default function MathGuide() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <p className="section-title">📐 Welding Math</p>
      <div className="info-banner">💡 These formulas show up on written tests and cert exams. Know them cold.</div>

      {mathTopics.map((m, i) => (
        <div
          key={i}
          className={`card expandable${expanded === i ? " expanded" : ""}`}
          onClick={() => setExpanded(expanded === i ? null : i)}
        >
          <div className="card-header-row">
            <span className="term-name">{m.title}</span>
            <span className="expand-arrow">{expanded === i ? "▲" : "▼"}</span>
          </div>
          {expanded === i && (
            <div className="card-body">
              <div className="formula-box">{m.formula}</div>
              <div className="example-box">📌 Example: {m.example}</div>
              <p className="card-desc">{m.desc}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
