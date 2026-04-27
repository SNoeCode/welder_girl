import { useState } from "react";
import { quizBank } from "../data/index.js";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const handleAnswer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === quizBank[index].answer) setScore(s => s + 1);
    setTimeout(() => {
      if (index + 1 >= quizBank.length) {
        setDone(true);
      } else {
        setIndex(n => n + 1);
        setSelected(null);
      }
    }, 1400);
  };

  const reset = () => { setIndex(0); setSelected(null); setScore(0); setDone(false); };

  if (done) {
    return (
      <div>
        <p className="section-title">✅ Practice Quiz</p>
        <div className="quiz-result">
          <div className="result-icon">{score >= 10 ? "🏆" : score >= 8 ? "💪" : score >= 6 ? "📚" : "🔄"}</div>
          <div className="result-score">{score} / {quizBank.length}</div>
          <div className="result-msg">
            {score >= 10 ? "You're crushing it. Cert-ready." :
             score >= 8  ? "Solid. Keep studying the weak spots." :
             score >= 6  ? "Getting there — review the Terms tab." :
                           "Review Safety and Terms, then try again."}
          </div>
          <button className="btn-primary" style={{ marginTop: 20 }} onClick={reset}>Retake Quiz</button>
        </div>
      </div>
    );
  }

  const q = quizBank[index];
  return (
    <div>
      <p className="section-title">✅ Practice Quiz</p>
      <div className="quiz-progress">
        <span>Question {index + 1} of {quizBank.length}</span>
        <span>Score: {score}</span>
      </div>
      <div className="quiz-question">{q.q}</div>
      {q.options.map((opt, i) => {
        let cls = "quiz-option";
        if (selected !== null) {
          if (i === q.answer) cls += " correct";
          else if (i === selected) cls += " wrong";
        }
        return (
          <div key={i} className={cls} onClick={() => handleAnswer(i)}>
            {String.fromCharCode(65 + i)}. {opt}
          </div>
        );
      })}
    </div>
  );
}
