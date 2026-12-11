import { Geist, Geist_Mono, Unbounded } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: ["300", "400", "600", "700"] });

export const latinFonts = `${geistSans.variable} ${geistMono.variable} ${display.variable}`;
