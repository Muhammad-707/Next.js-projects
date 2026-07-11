'use client';

import { useEffect, useState } from 'react';

import type { Heading } from '@/lib/posts';

type Props = {
  headings: Heading[];
  label: string;
};

export function TableOfContents({ headings, label }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -65% 0px' },
    );

    for (const heading of headings) {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={label}>
      <p className="eyebrow border-b border-rule pb-2">{label}</p>
      <ul className="mt-3 space-y-2">
        {headings.map((heading) => {
          const active = heading.id === activeId;
          return (
            <li key={heading.id} className={heading.depth === 3 ? 'ps-4' : undefined}>
              <a
                href={`#${heading.id}`}
                aria-current={active ? 'true' : undefined}
                className={`block border-s ps-3 text-[0.82rem] leading-snug transition-colors ${
                  active
                    ? 'border-accent text-accent-ink'
                    : 'border-rule text-faint hover:text-ink'
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
