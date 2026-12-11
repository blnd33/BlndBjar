import type { Lang } from "@/i18n/config";
import { captionsAr } from "@/i18n/dictionary";

/** "/projects/padel-house/mobile-booking.webp" → "Booking" (or its Arabic name). */
export function captionFor(src: string, lang: Lang) {
  const name = src.split("/").pop()!.replace(/\.\w+$/, "").replace(/^mobile-/, "");
  const words = name === "cover" ? "home" : name.replace(/-/g, " ");
  if (lang === "ar") return captionsAr[words] ?? words;
  return words.replace(/^\w/, (c) => c.toUpperCase());
}
