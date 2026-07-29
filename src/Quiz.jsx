import { useState } from "react";

export default function Quiz() {
  const [score, setScore] = useState(0);

  function checkAnswer(correct) {
    if (correct) {
      setScore(score + 1);
    }
  }

  return (
    <div>
      <h1>Quiz App</h1>

      <p data-testid="score">
        Score: {score}
      </p>

      <button onClick={() => checkAnswer(true)}>
        Correct Answer
      </button>

      <button onClick={() => checkAnswer(false)}>
        Wrong Answer
      </button>
    </div>
  );
}