interface TipBoxProps {
  type: 'tip' | 'warning';
  title?: string;
  children: React.ReactNode;
}

const config = {
  tip: {
    defaultTitle: '팁',
    containerClass: 'bg-tip-bg border-tip-border',
    titleClass: 'text-tip-text',
    icon: (
      <svg className="w-5 h-5 text-tip-text shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  warning: {
    defaultTitle: '주의',
    containerClass: 'bg-warning-bg border-warning-border',
    titleClass: 'text-warning-text',
    icon: (
      <svg className="w-5 h-5 text-warning-text shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
} as const;

export default function TipBox({ type, title, children }: TipBoxProps) {
  const { defaultTitle, containerClass, titleClass, icon } = config[type];

  return (
    <div className={`rounded-lg border-l-4 ${containerClass} p-4 my-4`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{icon}</div>
        <div>
          <p className={`font-semibold ${titleClass} mb-1`}>{title || defaultTitle}</p>
          <div className="text-foreground/85 text-sm space-y-2">{children}</div>
        </div>
      </div>
    </div>
  );
}
