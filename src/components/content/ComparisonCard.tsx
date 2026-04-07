interface ComparisonCardProps {
  bad: { label: string; content: string };
  good: { label: string; content: string };
}

export default function ComparisonCard({ bad, good }: ComparisonCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <div className="rounded-lg border border-danger-border bg-danger-bg p-4">
        <div className="flex items-center gap-2 mb-2">
          <svg
            className="w-5 h-5 text-danger shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="font-semibold text-danger">{bad.label || "나쁜 예"}</span>
        </div>
        <p className="italic font-mono text-sm text-foreground/80 whitespace-pre-wrap">
          {bad.content}
        </p>
      </div>

      <div className="rounded-lg border border-success-border bg-success-bg p-4">
        <div className="flex items-center gap-2 mb-2">
          <svg
            className="w-5 h-5 text-success shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-semibold text-success">{good.label || "좋은 예"}</span>
        </div>
        <p className="italic font-mono text-sm text-foreground/80 whitespace-pre-wrap">
          {good.content}
        </p>
      </div>
    </div>
  );
}
