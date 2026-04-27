const HF_API = import.meta.env.VITE_HF_SPACE_URL;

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
      answer: "I'm having trouble connecting to the AI right now. Try again in a moment.",
      sources: [],
    };
  }
}

export async function getQuizQuestion() {
  const res = await fetch(`${HF_API}/quiz/random`);
  return await res.json();
}

export async function checkHealth() {
  try {
    const res = await fetch(`${HF_API}/health`);
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}
