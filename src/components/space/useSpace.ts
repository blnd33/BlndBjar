"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { spaceText } from "@/i18n/space";

/** Everything a slide needs: language, the slides' text, the site's text and content. */
export function useSpace() {
  const i18n = useI18n();
  return { ...i18n, s: spaceText[i18n.lang] };
}

/** What every slide receives from the deck. */
export type SlideProps = {
  index: number;
  active: boolean;
  go: (i: number) => void;
  openProject: (slug: string) => void;
};
