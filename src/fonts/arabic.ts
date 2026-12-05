import { Cairo, IBM_Plex_Sans_Arabic } from "next/font/google";

const body = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400", "500", "600", "700"] });
const display = Cairo({ variable: "--font-arabic-display", subsets: ["arabic"], weight: ["600", "700", "800"] });

export const arabicFonts = `${body.variable} ${display.variable}`;
