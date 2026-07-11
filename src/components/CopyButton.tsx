'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export function CopyButton({ value }: { value: string }) {
  const t = useTranslations('post');
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard denied: leave the label alone rather than lie about it.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint transition-colors hover:text-accent-ink"
    >
      {copied ? t('copied') : t('copy')}
    </button>
  );
}
