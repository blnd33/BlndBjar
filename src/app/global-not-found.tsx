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
      <body className="noise min-h-screen">
        <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
          <p className="relative font-mono text-sm text-accent">{"// error 404"}</p>
          <h1 className="text-gradient relative mt-4 font-display text-8xl font-bold sm:text-9xl">404</h1>
          <p className="relative mt-4 text-muted">This page doesn&apos;t exist, or it moved.</p>
          <p className="relative mt-1 text-muted" dir="rtl" lang="ar">هذه الصفحة غير موجودة، أو تم نقلها.</p>
          <div className="relative mt-8 flex gap-3">
            <Link href="/" className="rounded-xl bg-fg px-6 py-3 text-sm font-medium text-black transition hover:bg-accent">
              Back home
            </Link>
            <Link href="/ar" lang="ar" className="rounded-xl border border-line px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent">
              الرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
