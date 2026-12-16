export default function QuizScore(props) {
  return (
    <div className="quiz-container">
      <div className="score-section">
        You scored {props.score} out of {props.numberOfQuestions}
      </div>
      <button
        onClick={() => window.location.reload()}
        className="next-button"
      >
        Reset
      </button>
    </div>
  );
}
