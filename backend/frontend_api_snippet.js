// ─────────────────────────────────────────────────────────────────
//  weldpro-frontend / src/api.js
//  Replace "YOUR_HF_USERNAME" with your actual Hugging Face username
// ─────────────────────────────────────────────────────────────────

const HF_API = "https://YOUR_HF_USERNAME-weldpro-ai.hf.space";

/**
 * Send a message to the WeldPro RAG backend
 * @param {string} message - user's question
 * @returns {{ answer: string, sources: string[] }}
 */
export async function askWelderBuddy(message) {
  try {
    const res = await fetch(`${HF_API}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("WeldPro API error:", err);
    return {
      answer: "I'm having trouble connecting to the AI right now. Check your connection or try again in a moment.",
      sources: [],
    };
  }
}

/**
 * Get a random quiz question
 * @returns {{ question: string, choices: string[], answer: string, category: string }}
 */
export async function getQuizQuestion() {
  const res = await fetch(`${HF_API}/quiz/random`);
  return await res.json();
}

/**
 * Health check - is the backend running?
 * @returns {boolean}
 */
export async function checkHealth() {
  try {
    const res = await fetch(`${HF_API}/health`);
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}

// ─── Example usage in your App.js Welder Buddy section ───────────
//
//  import { askWelderBuddy } from './api';
//
//  const handleBuddyQuestion = async (userMessage) => {
//    setLoading(true);
//    const { answer, sources } = await askWelderBuddy(userMessage);
//    setMessages(prev => [...prev, { role: 'assistant', text: answer }]);
//    setLoading(false);
//  };
