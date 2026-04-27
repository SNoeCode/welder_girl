export default function AIBuddy({
  styles,
  chatLog,
  chatInput,
  setChatInput,
  sendChat
}) {
  return (
    <div>
      <p style={styles.sectionTitle}>🤖 AI Welder Buddy</p>

      <div style={{ display: "flex", flexDirection: "column", minHeight: 400, maxHeight: 500, overflowY: "auto", marginBottom: 16 }}>
        {chatLog.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "ai" ? "flex-start" : "flex-end" }}>
            <div style={styles.chatBubble(msg.role)}>
              {msg.role === "ai" && (
                <span style={{ color: "#ff6b00", fontWeight: 800, fontSize: 11, letterSpacing: 1 }}>
                  ⚡ WELDPRO AI  
                </span>
              )}
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          style={{ ...styles.input, flex: 1 }}
          placeholder="Ask anything about welding..."
          value={chatInput}
          onChange={e => setChatInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendChat()}
        />
        <button style={styles.btn} onClick={sendChat}>➤</button>
      </div>

      <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
        {["What PPE do I need?", "Explain MIG welding", "Welding math help", "Safety checklist"].map(q => (
          <button
            key={q}
            style={{ ...styles.btnOutline, fontSize: 11, padding: "5px 10px" }}
            onClick={() => setChatInput(q)}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
