import { Noto_Kufi_Arabic, Noto_Sans_Arabic } from "next/font/google";

/** Kufi for headings and boards (it reads like signage), Noto Sans Arabic for running text. */
const display = Noto_Kufi_Arabic({ variable: "--font-arabic-display", subsets: ["arabic"] });
const body = Noto_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"] });

export const arabicFonts = `${body.variable} ${display.variable}`;
