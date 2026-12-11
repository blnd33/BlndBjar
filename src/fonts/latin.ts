import { Archivo, Geist_Mono } from "next/font/google";

/** Archivo carries the whole page: wide for the hoarding headline, condensed for boards, normal for text. */
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
/** Mono only for measurements and data: years, domains, stacks. */
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const latinFonts = `${archivo.variable} ${mono.variable}`;
