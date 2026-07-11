import type { Category } from '@/lib/schema';

type Props = {
  category: Category;
  className?: string;
};

/** Abstract side profiles — single colour, no logos, no marques. */
export function Silhouette({ category, className = '' }: Props) {
  const shared = {
    className,
    viewBox: '0 0 240 90',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };

  if (category === 'cars') {
    return (
      <svg {...shared}>
        <path d="M14 66h26" />
        <path d="M40 66c0-8 5-14 13-14s13 6 13 14" />
        <path d="M66 66h96" />
        <path d="M162 66c0-8 5-14 13-14s13 6 13 14" />
        <path d="M188 66h24" />
        <path d="M18 66c-2-9 3-14 12-16l30-6c8-9 18-15 32-17 20-3 38 2 52 13l24 5c14 3 22 9 24 21" />
        <path d="M68 44c10-8 22-12 36-13 13-1 26 2 37 9" />
        <path d="M104 31v18" />
        <path d="M22 74h196" />
      </svg>
    );
  }

  if (category === 'motorcycles') {
    return (
      <svg {...shared}>
        <circle cx="52" cy="58" r="18" />
        <circle cx="52" cy="58" r="4" />
        <circle cx="188" cy="58" r="18" />
        <circle cx="188" cy="58" r="4" />
        <path d="M52 58 78 30h22" />
        <path d="M100 26h26" />
        <path d="M96 34c14-2 26 2 34 12 6 8 4 16-4 20l-40 6c-8 1-12-3-10-10l6-20c1-5 6-8 14-8z" />
        <path d="M126 66l30-8c8-2 16 0 22 4l10 6" />
        <path d="M88 62l16 10h34" />
        <path d="M34 76h172" />
      </svg>
    );
  }

  if (category === 'yachts') {
    return (
      <svg {...shared}>
        <path d="M18 62h204c-6 12-20 18-40 18H52c-16 0-28-6-34-18z" />
        <path d="M40 62l14-18h122c10 0 18 4 24 12l6 6" />
        <path d="M70 44l10-14h72c8 0 14 3 18 9l4 5" />
        <path d="M96 30l6-9h40" />
        <path d="M142 21h10l6 9" />
        <path d="M60 53h30M110 53h60M120 37h30" />
        <path d="M10 76h220" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <path d="M20 52c8-8 24-13 44-15l64-6c18-2 40 0 62 5 14 3 24 8 30 13-6 5-16 10-30 13-22 5-44 7-62 5l-64-6c-20-2-36-7-44-15z" />
      <path d="M96 46 66 16h12l42 28" />
      <path d="M96 58l-30 30h12l42-28" />
      <path d="M176 46l-14-16h8l22 15" />
      <path d="M176 58l-14 16h8l22-15" />
      <path d="M120 46h44M130 58h30" />
      <path d="M40 44h18M40 60h18" />
    </svg>
  );
}
