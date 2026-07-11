import type { ReactNode } from 'react';

/** Sticky rail beside the article; collapses above the body on narrow screens. */
export function MarginRail({ children }: { children: ReactNode }) {
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="border-b border-rule pb-6 lg:border-0 lg:pb-0">{children}</div>
    </aside>
  );
}
