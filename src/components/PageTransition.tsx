/** Page entrance: a short CSS uncover, so a page never waits on JavaScript to be visible. */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
