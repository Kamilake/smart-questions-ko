interface QABlockProps {
  question: string;
  answer: string;
}

export default function QABlock({ question, answer }: QABlockProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 my-3">
      <p className="font-bold text-foreground mb-2">
        <span className="text-primary font-mono mr-1">Q:</span>
        {question}
      </p>
      <p className="text-muted italic">
        <span className="font-mono font-semibold mr-1 not-italic">A:</span>
        {answer}
      </p>
    </div>
  );
}
