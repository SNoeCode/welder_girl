import { useState } from "react";
import { checklist } from "../data/index.js";

export default function Checklist() {
  const [checked, setChecked] = useState({});

  const toggle = (cat, item) => {
    const key = `${cat}||${item}`;
    setChecked(c => ({ ...c, [key]: !c[key] }));
  };

  return (
    <div>
      <p className="section-title">🧰 TCAT Supply & Tool Checklist</p>
      <p style={{ fontSize: 13, color: "#888", marginBottom: 12 }}>
        From the official TCAT Knoxville cost sheet — Summer 2026. All costs outside tuition/fees are estimates and subject to change.
      </p>

      {checklist.map((cat, ci) => {
        const total = cat.items.length;
        const done = cat.items.filter(item => checked[`${cat.category}||${item}`]).length;
        return (
          <div key={ci} className="card" style={{ marginBottom: 16 }}>
            <div className="checklist-header">
              <span className="card-title">{cat.category}</span>
              <span className="badge">{done}/{total}</span>
            </div>
            {cat.items.map((item, ii) => {
              const key = `${cat.category}||${item}`;
              const isChecked = !!checked[key];
              return (
                <div key={ii} className="check-item" onClick={() => toggle(cat.category, item)}>
                  <div className={`checkbox${isChecked ? " checked" : ""}`}>{isChecked ? "✓" : ""}</div>
                  <span className={`check-label${isChecked ? " checked-label" : ""}`}>{item}</span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
