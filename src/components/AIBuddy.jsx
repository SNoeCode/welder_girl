import { useState, useRef, useEffect } from "react";
import { getAIResponse } from "../data/index.js";

const QUICK_PROMPTS = ["What PPE do I need?", "Explain MIG welding", "Welding math help", "Weld defects", "Cert test tips", "Week 1 safety"];

export default function AIBuddy() {
  const [log, setLog] = useState([
    { role: "ai", text: "Hey! I'm your WeldPro AI buddy — trained on welding safety, processes, math, and TCAT curriculum. Ask me anything. What do you want to learn first? 🔥" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [log]);

  const send = () => {
    if (!input.trim()) return;
    const msg = input.trim();
    setLog(l => [...l, { role: "user", text: msg }]);
    setInput("");
    setTimeout(() => {
      setLog(l => [...l, { role: "ai", text: getAIResponse(msg) }]);
    }, 600);
  };

  return (
    <div>
      <p className="section-title">🤖 AI Welder Buddy</p>

      <div className="chat-window">
        {log.map((msg, i) => (
          <div key={i} className={`chat-bubble chat-${msg.role}`}>
            {msg.role === "ai" && <span className="ai-label">⚡ WELDPRO  </span>}
            {msg.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-row">
        <input
          className="search-input"
          style={{ flex: 1 }}
          placeholder="Ask anything about welding..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
        />
        <button className="btn-send" onClick={send}>➤</button>
      </div>

      <div className="quick-prompts">
        {QUICK_PROMPTS.map(q => (
          <button key={q} className="quick-btn" onClick={() => setInput(q)}>{q}</button>
        ))}
      </div>
    </div>
  );
}
