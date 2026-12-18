import { getLocales } from 'expo-localization';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Lang } from '@/theme';

import { messages, type MessageKey } from './messages';

export type { MessageKey } from './messages';
export const LANGS: readonly Lang[] = ['ko', 'vi', 'en', 'ru'];

/** 기기 언어가 지원 언어면 그 언어, 아니면 영어. */
export function detectLang(): Lang {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return (LANGS as readonly string[]).includes(code) ? (code as Lang) : 'en';
}

type Params = Record<string, string | number>;

export function translate(lang: Lang, key: MessageKey, params?: Params): string {
  const template = messages[lang][key] ?? messages.ko[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
}

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey, params?: Params) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLang] = useState<Lang>(() => initialLang ?? detectLang());
  const t = useCallback((key: MessageKey, params?: Params) => translate(lang, key, params), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** 지금 언어와 번역 함수. 예: const { t, lang } = useI18n(); <Text style={type('body', lang)}>{t('key')}</Text> */
export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside <I18nProvider>');
  return value;
}
