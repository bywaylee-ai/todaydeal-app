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

type TimeKey = 'time.justNow' | 'time.minutes' | 'time.hours' | 'time.yesterday' | 'time.days' | 'time.date';
type Translate = (key: TimeKey, params?: Record<string, number>) => string;

/**
 * 올린 시각을 "10분 전", "어제"처럼 씁니다. 7일이 넘으면 언어에 맞는 날짜로 씁니다.
 * t는 useI18n()의 번역 함수입니다.
 */
export function formatRelativeTime(at: Date | string | number, t: Translate, now: Date = new Date()): string {
  const date = at instanceof Date ? at : new Date(at);
  const minutes = Math.floor((now.getTime() - date.getTime()) / 60000);
  if (minutes < 1) return t('time.justNow');
  if (minutes < 60) return t('time.minutes', { n: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t('time.hours', { n: hours });
  const days = Math.floor(hours / 24);
  if (days === 1) return t('time.yesterday');
  if (days < 7) return t('time.days', { n: days });
  return t('time.date', { d: date.getDate(), m: date.getMonth() + 1 });
}
