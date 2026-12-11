import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { latinFonts } from "@/fonts/latin";

export const metadata: Metadata = {
  title: "404 | Blnd Bjar Ismail",
  description: "This page doesn't exist, or it moved.",
};

/** Shown for URLs that match no route. Each language's own not-found handles missing projects. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${latinFonts} antialiased`}>
      <body className="min-h-screen">
        <main className="hoarding relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
          <div aria-hidden className="tape-edge absolute inset-x-[-10%] top-[30%] h-10 -rotate-6" />
          <div aria-hidden className="tape-edge absolute inset-x-[-10%] top-[34%] h-10 rotate-3" />
          <div className="board board-frame relative px-8 py-10 sm:px-14">
            <p className="font-mono text-sm font-semibold text-ink-2">404</p>
            <h1 className="type-wide mt-2 text-6xl text-asphalt sm:text-8xl">Road closed.</h1>
            <p className="mt-4 text-lg text-ink-2">This page doesn&apos;t exist, or it moved.</p>
            <p className="mt-1 text-lg text-ink-2" dir="rtl" lang="ar">
              الطريق مغلق. هذه الصفحة غير موجودة، أو تم نقلها.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/" className="plaque">
                Back home
              </Link>
              <Link href="/ar" lang="ar" className="plaque plaque-light">
                الرئيسية
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
