'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';

// The theme lives on <html class="light">, written before paint by ThemeScript.
// Reading it straight from the DOM keeps a single source of truth.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains('light');
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const t = useTranslations('theme');
  const light = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !light;
    document.documentElement.classList.toggle('light', next);
    try {
      localStorage.setItem('ak-theme', next ? 'light' : 'dark');
    } catch {
      // Private mode: the toggle still works for this session.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? t('toDark') : t('toLight')}
      className="flex h-8 w-8 shrink-0 items-center justify-center border border-rule text-dim transition-colors hover:border-accent hover:text-accent-ink"
    >
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="3.4" />
        <path d="M8 .8v1.8M8 13.4v1.8M.8 8h1.8M13.4 8h1.8M2.9 2.9l1.3 1.3M11.8 11.8l1.3 1.3M13.1 2.9l-1.3 1.3M4.2 11.8l-1.3 1.3" />
      </svg>
    </button>
  );
}
