import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <p className="relative font-mono text-sm text-accent">{"// error 404"}</p>
      <h1 className="text-gradient relative mt-4 font-display text-8xl font-bold sm:text-9xl">404</h1>
      <p className="relative mt-4 text-muted">This page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="relative mt-8 rounded-xl bg-fg px-6 py-3 text-sm font-medium text-black transition hover:bg-accent">
        Back home
      </Link>
    </section>
  );
}
