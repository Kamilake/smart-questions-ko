export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-4 py-10">
      <div className="mx-auto max-w-5xl space-y-4 text-center text-sm text-muted">
        <p>
          원문:{' '}
          <a
            href="http://catb.org/~esr/faqs/smart-questions.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            How To Ask Questions The Smart Way
          </a>
        </p>
        <p>원저작자: Eric Steven Raymond, Rick Moen</p>
        <p>한국어 번역: 2026년 4월</p>
        <p>
          본 문서의 복사 정책은{' '}
          <a
            href="http://www.catb.org/~esr/copying.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:text-primary-dark"
          >
            원문 복사 정책
          </a>
          을 따릅니다.
        </p>
        <p className="text-xs">
          &copy; Eric Steven Raymond, Rick Moen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
