interface AnswerBlockProps {
  answer: string;
}

export default function AnswerBlock({ answer }: AnswerBlockProps) {
  return (
    <div className="explore-container">
      <p className="answer-block">{answer}</p>
    </div>
  );
}
