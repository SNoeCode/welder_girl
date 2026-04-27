export default function Quiz({
  styles,
  quizQuestions,
  quizIndex,
  selected,
  score,
  quizDone,
  handleAnswer,
  resetQuiz
}) {
  return (
    <div>
      <p style={styles.sectionTitle}>✅ Practice Quiz</p>

      {quizDone ? (
        <div style={{ textAlign: "center", padding: 30 }}>
          <div style={{ fontSize: 60 }}>
            {score >= 4 ? "🏆" : score >= 3 ? "💪" : "📚"}
          </div>

          <div style={{ fontSize: 32, fontWeight: 900, color: "#ff6b00", marginTop: 10 }}>
            {score} / {quizQuestions.length}
          </div>

          <div style={{ fontSize: 16, color: "#a0826a", marginTop: 6 }}>
            {score >= 4 ? "Crushing it! Keep going." : "Keep studying — you got this!"}
          </div>

          <button style={{ ...styles.btn, marginTop: 20 }} onClick={resetQuiz}>
            Retake Quiz
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, fontSize: 12, color: "#a0826a" }}>
            <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
            <span>Score: {score}</span>
          </div>

          <div style={{ background: "#1a0d00", border: "1px solid #ff6b0066", borderRadius: 10, padding: 20, marginBottom: 20 }}>
            <p style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.5, margin: 0 }}>
              {quizQuestions[quizIndex].q}
            </p>
          </div>

          {quizQuestions[quizIndex].options.map((opt, i) => {
            let bg = "#141414", border = "#2a2a2a", color = "#f0e6d3";

            if (selected !== null) {
              if (i === quizQuestions[quizIndex].answer) {
                bg = "#0a2a0a"; border = "#44aa44"; color = "#44ff44";
              } else if (i === selected) {
                bg = "#2a0a0a"; border = "#ff4444"; color = "#ff8888";
              }
            }

            return (
              <div
                key={i}
                onClick={() => handleAnswer(i)}
                style={{
                  background: bg,
                  border: `1px solid ${border}`,
                  borderRadius: 8,
                  padding: "14px 16px",
                  marginBottom: 10,
                  cursor: "pointer",
                  color,
                  fontSize: 15,
                  fontWeight: 600,
                  transition: "all 0.2s"
                }}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
