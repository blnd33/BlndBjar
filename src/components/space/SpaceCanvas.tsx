"use client";

import { useEffect, useRef, useState } from "react";
import type { SpaceScene, SlideLayout } from "@/space/scene";

type Props = {
  slide: number;
  layout: SlideLayout;
  dir: "ltr" | "rtl";
  onProgress(p: number): void;
  onReady(): void;
  onHover(slide: number | null, x: number, y: number): void;
  onPlanetClick(slide: number): void;
};

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** The solar system behind the slides. three.js loads on demand, after the slides are on screen. */
export default function SpaceCanvas({ slide, layout, dir, ...handlers }: Props) {
  const gl = useRef<HTMLCanvasElement>(null);
  const fx = useRef<HTMLCanvasElement>(null);
  const scene = useRef<SpaceScene | null>(null);
  const on = useRef(handlers);
  const [fallback, setFallback] = useState(false);

  const view = useRef({ slide, layout });
  useEffect(() => {
    on.current = handlers;
    view.current = { slide, layout };
  });

  useEffect(() => {
    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- WebGL support is only known in the browser
      setFallback(true);
      on.current.onReady();
      return;
    }
    let cancelled = false;
    import("@/space/scene").then(({ createSpaceScene }) => {
      if (cancelled || !gl.current || !fx.current) return;
      scene.current = createSpaceScene(gl.current, fx.current, {
        dir,
        reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
        mobile: matchMedia("(max-width: 860px), (pointer: coarse)").matches,
        onProgress: (p) => on.current.onProgress(p),
        onReady: () => on.current.onReady(),
        onPlanetHover: (s, x, y) => on.current.onHover(s, x, y),
        onPlanetClick: (s) => on.current.onPlanetClick(s),
      });
      scene.current.setSlide(view.current.slide, view.current.layout);
    }, () => on.current.onReady());
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [dir]);

  useEffect(() => {
    scene.current?.setSlide(slide, layout);
  });

  if (fallback) return <div className="space-fallback" aria-hidden />;
  return (
    <>
      <canvas ref={gl} aria-hidden />
      <canvas ref={fx} className="space-fx" aria-hidden />
    </>
  );
}
