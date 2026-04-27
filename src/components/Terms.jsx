import { useState } from "react";
import { terms } from "../data/index.js";

export default function Terms() {
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = terms.filter(t =>
    t.term.toLowerCase().includes(search.toLowerCase()) ||
    t.def.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <p className="section-title">📖 Welding Glossary</p>
      <input
        className="search-input"
        placeholder="🔍  Search terms..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="term-count">{filtered.length} terms</div>

      {filtered.map((t, i) => (
        <div
          key={i}
          className={`card expandable${expanded === i ? " expanded" : ""}`}
          onClick={() => setExpanded(expanded === i ? null : i)}
        >
          <div className="card-header-row">
            <span className="term-name">{t.term}</span>
            <span className="expand-arrow">{expanded === i ? "▲" : "▼"}</span>
          </div>
          {expanded === i && <p className="card-desc">{t.def}</p>}
        </div>
      ))}
    </div>
  );
}
