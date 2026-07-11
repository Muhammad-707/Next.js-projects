import type { Locale } from '@/i18n/routing';

const LOCALE_TAG: Record<Locale, string> = {
  en: 'en-US',
  ru: 'ru-RU',
  tj: 'tg-TJ',
};

export function formatPrice(price: number, locale: Locale, compact = false) {
  return new Intl.NumberFormat(LOCALE_TAG[locale], {
    style: 'currency',
    currency: 'USD',
    notation: compact ? 'compact' : 'standard',
    maximumFractionDigits: compact ? 1 : 0,
  }).format(price);
}

export function formatLot(lot: number) {
  return String(lot).padStart(3, '0');
}
