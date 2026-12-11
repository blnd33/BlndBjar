"use client";

import { useEffect, useRef, useState } from "react";
import { shownProgress } from "@/space/loader";
import { useSpace } from "./useSpace";

/**
 * "Aligning the planets": a small orrery and a count to 100%. It follows the planet maps
 * as they load, but always takes at least four seconds, then calls onFinish and fades away.
 */
export default function SpaceLoader({ progress, loaded, onFinish }: { progress: number; loaded: boolean; onFinish: () => void }) {
  const { s } = useSpace();
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  const real = useRef(0);
  const finish = useRef(onFinish);

  useEffect(() => {
    real.current = loaded ? 1 : progress;
    finish.current = onFinish;
  });

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = shownProgress(real.current, now - start);
      setShown(p);
      if (p >= 1) {
        setDone(true);
        finish.current();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pct = Math.round(shown * 100);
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
