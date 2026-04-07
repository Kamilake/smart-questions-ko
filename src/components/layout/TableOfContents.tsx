'use client';

import { useEffect, useState, useCallback } from 'react';

interface TocItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  isOpen?: boolean;
  onClose?: () => void;
}

export default function TableOfContents({
  items,
  isOpen = false,
  onClose,
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const ids = items.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          setActiveId(intersecting[0].target.id);
        }
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleClick = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      onClose?.();
    },
    [onClose]
  );

  const navContent = (
    <nav aria-label="목차">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
        목차
      </h2>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className={`block w-full text-left text-sm leading-relaxed transition-colors duration-150 ${item.level === 2 ? 'pl-4' : ''
                } ${activeId === item.id
                  ? 'border-l-2 border-primary pl-3 font-medium text-primary'
                  : 'border-l-2 border-transparent pl-3 text-muted hover:text-foreground'
                }`}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Desktop: sticky sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4">
          {navContent}
        </div>
      </aside>

      {/* Mobile: overlay panel */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={onClose} />

        <div
          className={`absolute top-0 left-0 h-full w-72 bg-background border-r border-border p-6 overflow-y-auto transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-semibold uppercase tracking-wider text-muted">
              목차
            </span>
            <button
              onClick={onClose}
              aria-label="목차 닫기"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleClick(item.id)}
                  className={`block w-full text-left text-sm leading-relaxed transition-colors duration-150 ${item.level === 2 ? 'pl-4' : ''
                    } ${activeId === item.id
                      ? 'border-l-2 border-primary pl-3 font-medium text-primary'
                      : 'border-l-2 border-transparent pl-3 text-muted hover:text-foreground'
                    }`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
