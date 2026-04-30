import { useState } from "react";
import { weeklyUnits } from "../data/index.js";

export default function Curriculum({ navigate }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div>
      <p className="section-title">📋 18-Week Curriculum</p>
      <div className="info-banner">✓ TCAT Welding Technology — Union County. Based on <strong>Jeffus: Welding Principles &amp; Applications, 8th Ed.</strong> Tap any week to expand topics + study tips.</div>

      {weeklyUnits.map((unit, i) => (
        <div
          key={i}
          className={`card expandable${expanded === i ? " expanded" : ""}`}
          onClick={() => setExpanded(expanded === i ? null : i)}
        >
          <div className="card-header-row">
            <div>
              <div className="week-label">{unit.week}</div>
              <div className="card-title">{unit.title}</div>
            </div>
            <span className="expand-arrow">{expanded === i ? "▲" : "▼"}</span>
          </div>

          {expanded === i && (
            <div className="card-body">
              {unit.chapters && (
                <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>
                  📖 <strong>Textbook:</strong> {unit.chapters} — Jeffus 8th Ed.
                </div>
              )}
              {unit.topics.map((t, j) => (
                <div key={j} className="topic-item">
                  <div className="topic-dot" />
                  <span>{t}</span>
                </div>
              ))}
              <div className="tip-box">💡 <strong>Pro Tip:</strong> {unit.tip}</div>
              <div className="card-actions">
                <button className="btn-primary" onClick={e => { e.stopPropagation(); navigate("quiz"); }}>Quiz Me</button>
                <button className="btn-outline" onClick={e => { e.stopPropagation(); navigate("ai"); }}>Ask AI</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
