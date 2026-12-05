"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { localePath, type Lang } from "./config";
import { dictionaries } from "./dictionary";
import { getContent } from "./content";

const I18nContext = createContext<Lang>("en");

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <I18nContext.Provider value={lang}>{children}</I18nContext.Provider>;
}

/** Current language, its interface text, its content, and a helper to build links in it. */
export function useI18n() {
  const lang = useContext(I18nContext);
  return useMemo(
    () => ({
      lang,
      t: dictionaries[lang],
      content: getContent(lang),
      path: (p: string) => localePath(lang, p),
    }),
    [lang],
  );
}
