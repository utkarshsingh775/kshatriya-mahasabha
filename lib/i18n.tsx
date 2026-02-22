"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Locale = "hi" | "en";

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (hi: string, en: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "hi",
  setLocale: () => {},
  t: (hi) => hi,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("hi");

  const t = (hi: string, en: string) => (locale === "hi" ? hi : en);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
