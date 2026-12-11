import { useSpace } from "./useSpace";

/** "Aligning the planets": a small orrery and the real progress of the planet maps. */
export default function SpaceLoader({ progress, done }: { progress: number; done: boolean }) {
  const { s } = useSpace();
  const pct = Math.round(progress * 100);
  return (
    <div className="space-loader" data-done={done} aria-hidden={done} role="status" aria-live="polite">
      <div className="orrery" aria-hidden>
        <i />
        <i />
        <i />
        <b />
      </div>
      <p>
        {s.loader.title}
        <span className="bar" aria-hidden>
          <span style={{ width: `${pct}%` }} />
        </span>
        <span className="pct" dir="ltr">{pct}%</span>
      </p>
    </div>
  );
}
