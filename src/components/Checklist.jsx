export default function Checklist({
  styles,
  checklist,
  checkedItems,
  toggleCheck
}) {
  return (
    <div>
      <p style={styles.sectionTitle}>🧰 Supplies Checklist</p>

      {checklist.map((cat, ci) => {
        const total = cat.items.length;
        const done = cat.items.filter(item => checkedItems[`${cat.category}-${item}`]).length;

        return (
          <div key={ci} style={{ ...styles.card, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#ff8c44" }}>{cat.category}</div>
              <span style={{ ...styles.sparkBadge, fontSize: 11 }}>{done}/{total}</span>
            </div>

            {cat.items.map((item, ii) => {
              const key = `${cat.category}-${item}`;

              return (
                <div
                  key={ii}
                  onClick={() => toggleCheck(cat.category, item)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "8px 0",
                    borderBottom: "1px solid #1a1a1a",
                    cursor: "pointer"
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      border: "2px solid",
                      borderColor: checkedItems[key] ? "#ff6b00" : "#444",
                      background: checkedItems[key] ? "#ff6b00" : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      fontSize: 12
                    }}
                  >
                    {checkedItems[key] ? "✓" : ""}
                  </div>

                  <span
                    style={{
                      fontSize: 14,
                      color: checkedItems[key] ? "#ff8c00" : "#f0e6d3",
                      textDecoration: checkedItems[key] ? "line-through" : "none"
                    }}
                  >
                    {item}
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
