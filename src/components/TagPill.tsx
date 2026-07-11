import { Link } from '@/i18n/navigation';

export function TagPill({ tag }: { tag: string }) {
  return (
    <Link
      href={`/tags/${tag}`}
      className="border border-rule px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-faint transition-colors hover:border-accent hover:text-accent-ink"
    >
      {tag}
    </Link>
  );
}
