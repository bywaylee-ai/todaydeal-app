import type { Lang } from '@/theme';

const GROUP: Record<Lang, string> = { ko: ',', en: ',', vi: '.', ru: '\u00a0' };

/**
 * 베트남 동(VND) 가격을 언어에 맞게 씁니다. 동은 소수점이 없어 반올림합니다.
 * ko·en: 18,500,000₫ / vi: 18.500.000 ₫ / ru: 18 500 000 ₫
 * Intl 지원이 기기마다 달라 직접 묶습니다.
 */
export function formatPrice(vnd: number, lang: Lang): string {
  const digits = Math.round(Math.abs(vnd)).toString();
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP[lang]);
  const sign = vnd < 0 ? '-' : '';
  const space = lang === 'vi' || lang === 'ru' ? '\u00a0' : '';
  return `${sign}${grouped}${space}₫`;
}
