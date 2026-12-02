import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Locale, LocalizedList, LocalizedText } from '../types/method';
import { uz, type Dict } from './uz';
import { ru } from './ru';
import { en } from './en';

const LOCALE_KEY = 'darslab_open_locale';
const DICTIONARIES: Record<Locale, Dict> = { uz, ru, en };

interface I18nContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  t: Dict;
  pick: (text: LocalizedText) => string;
  pickList: (list: LocalizedList) => string[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_KEY);
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return 'uz';
  });

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    try {
      window.localStorage.setItem(LOCALE_KEY, loc);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t: DICTIONARIES[locale],
      pick: (text) => text[locale] || text.uz || text.en,
      pickList: (list) => list[locale] ?? list.uz ?? [],
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
