import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { business, type Language } from '@/data/business';
import { translations, type TranslationKey } from '@/data/translations';

interface I18nContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'atlas-lang';

function getInitialLang(): Language {
  if (typeof window === 'undefined') return business.defaultLanguage;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && business.languages.includes(stored as Language)) {
    return stored as Language;
  }
  return business.defaultLanguage;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (l: Language) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      dir,
      t: (key: string) =>
        translations[lang][key as TranslationKey] ??
        translations.en[key as TranslationKey] ??
        key,
    }),
    [lang, dir],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
