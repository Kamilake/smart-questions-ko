'use client';

import ThemeToggle from '@/components/common/ThemeToggle';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="fixed top-[3px] left-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button
            onClick={onMenuToggle}
            aria-label="목차 열기"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>

          <h1 className="text-base font-bold text-foreground sm:text-lg">
            똑똑하게 질문하는 법
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="http://catb.org/~esr/faqs/smart-questions.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-sm text-muted underline-offset-2 transition-colors hover:text-primary hover:underline sm:inline"
          >
            원문 보기
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
