import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { TRANSLATIONS, type Locale, type TranslationDict } from './translations';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslationDict;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const LOCALE_KEY = 'vocal_acoustics_locale';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(LOCALE_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  });

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // ignore
    }
    document.documentElement.lang = next;
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === 'tr'
        ? 'Kalibrato — Şan ve Diksiyon Ölçümü'
        : 'Kalibrato — Singing and Diction Measurement';
  }, [locale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: TRANSLATIONS[locale] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
