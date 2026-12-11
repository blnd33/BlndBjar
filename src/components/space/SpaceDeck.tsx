"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { switchPath } from "@/i18n/config";
import { SLIDES, clampSlide, hashFor, slideFromHash } from "@/space/slides";
import { useSpace } from "./useSpace";
import SpaceCanvas from "./SpaceCanvas";
import SpaceLoader from "./SpaceLoader";
import CaseModal from "./CaseModal";
import HomeSlide from "./slides/HomeSlide";
import AboutSlide from "./slides/AboutSlide";
import SkillsSlide from "./slides/SkillsSlide";
import JourneySlide from "./slides/JourneySlide";
import AgencySlide from "./slides/AgencySlide";
import ProjectsSlide from "./slides/ProjectsSlide";
import FeaturedSlide from "./slides/FeaturedSlide";
import ClientsSlide from "./slides/ClientsSlide";
import ContactSlide from "./slides/ContactSlide";
import "./space.css";

const SLIDE_COMPONENTS = [HomeSlide, AboutSlide, SkillsSlide, JourneySlide, AgencySlide, ProjectsSlide, FeaturedSlide, ClientsSlide, ContactSlide];
/** Slides whose pictures run along the bottom, so the planet rises to the top right. */
const DECK_SLIDES = new Set([3, 5]);
const WHEEL_LOCK_MS = 1200;

/** Can this element (or one of its parents up to the slide) still scroll in that direction? */
function canScroll(from: EventTarget | null, axis: "x" | "y", delta: number) {
  for (let el = from as HTMLElement | null; el && !el.classList?.contains("slide"); el = el.parentElement) {
    const style = getComputedStyle(el);
    const overflow = axis === "y" ? style.overflowY : style.overflowX;
    if (overflow !== "auto" && overflow !== "scroll") continue;
    if (axis === "y" ? el.scrollHeight <= el.clientHeight + 1 : el.scrollWidth <= el.clientWidth + 1) continue;
    if (axis === "x") return true;
    if (delta > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
  }
  return false;
}

/** The home page: nine slides over the solar system, one at a time. */
export default function SpaceDeck() {
  const { s, lang, content } = useSpace();
  const pathname = usePathname();
  const [cur, setCur] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [project, setProject] = useState<string | null>(null);
  const tip = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const curRef = useRef(0);
  useEffect(() => {
    curRef.current = cur;
  }, [cur]);

  const go = useCallback((i: number) => {
    const next = clampSlide(i);
    curRef.current = next;
    setCur(next);
    setMenu(false);
    setProject(null);
    // the URL follows the slide, so it can be shared and the back button returns to it
    history.replaceState(null, "", hashFor(next) || location.pathname);
  }, []);

  // open the slide named in the URL (#projects), now and whenever the hash changes
  useEffect(() => {
    const fromHash = () => setCur(slideFromHash(location.hash));
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);


  // wheel, keys and swipes move one slide at a time
  useEffect(() => {
    const busy = () => project !== null || menu;
    const step = (dir: number) => {
      const now = performance.now();
      if (now < lock.current) return;
      lock.current = now + WHEEL_LOCK_MS;
      go(curRef.current + dir);
    };
    const onWheel = (e: WheelEvent) => {
      if (busy() || Math.abs(e.deltaY) < 8 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScroll(e.target, "y", e.deltaY)) return;
      step(e.deltaY > 0 ? 1 : -1);
    };
    const onKey = (e: KeyboardEvent) => {
      if (busy() || (e.target as HTMLElement).closest?.("input,textarea,select,[data-scroll-x]")) return;
      if (["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !(e.target as HTMLElement).closest?.("button,a"))) {
        e.preventDefault();
        lock.current = 0;
        step(1);
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        lock.current = 0;
        step(-1);
      } else if (e.key === "Home") {
        go(0);
      } else if (e.key === "End") {
        go(SLIDES.length - 1);
      }
    };
    let start: { x: number; y: number; target: EventTarget | null; panel: Element | null; top: number } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const panel = (e.target as Element).closest?.("[data-scroll]") ?? null;
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY, target: e.target, panel, top: panel?.scrollTop ?? 0 };
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!start || busy()) return;
      const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
      const { target, panel, top } = start;
      start = null;
      if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.3) return;
      // the swipe scrolled the slide's panel: that was the gesture, not a slide change
      if (panel && Math.abs(panel.scrollTop - top) > 2) return;
      // a panel that scrolled this time, or still can, keeps the swipe for itself
      if (canScroll(target, "y", -dy)) return;
      lock.current = 0;
      step(dy < 0 ? 1 : -1);
    };
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("keydown", onKey);
    addEventListener("touchstart", onTouchStart, { passive: true });
    addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      removeEventListener("wheel", onWheel);
      removeEventListener("keydown", onKey);
      removeEventListener("touchstart", onTouchStart);
      removeEventListener("touchend", onTouchEnd);
    };
  }, [go, menu, project]);

  // move the planet tooltip without re-rendering the deck
  const onHover = useCallback(
    (slide: number | null, x: number, y: number) => {
      const el = tip.current;
      if (!el) return;
      if (slide === null) {
        el.style.opacity = "0";
        return;
      }
      el.innerHTML = "";
      const b = document.createElement("b");
      b.textContent = s.bodies[slide];
      el.append(b, slide === 0 ? s.sunHint : s.slides[slide]);
      el.style.opacity = "1";
      el.style.transform = `translate(${x + 16}px, ${y + 14}px)`;
    },
    [s],
  );

  const closeProject = useCallback(() => setProject(null), []);
  const otherLang = lang === "en" ? "ar" : "en";

  return (
    <div className="space-root" dir={lang === "ar" ? "rtl" : "ltr"}>
      <SpaceCanvas
        slide={cur}
        layout={DECK_SLIDES.has(cur) ? "deck" : "side"}
        dir={lang === "ar" ? "rtl" : "ltr"}
        onProgress={setProgress}
        onReady={() => setLoaded(true)}
        revealed={!intro}
        onHover={onHover}
        onPlanetClick={go}
      />
      <div className="space-shade" aria-hidden />
      <div ref={tip} className="space-tip" aria-hidden />

      <header className="space-header" data-ui>
        <button type="button" className="space-brand" style={{ background: "none", border: 0, cursor: "pointer" }} onClick={() => go(0)} dir="ltr">
          {content.profile.shortName.toUpperCase()}
        </button>
        <nav className="space-nav" aria-label={s.menu.label}>
          {s.slides.map((name, i) => (
            <button key={name} type="button" aria-current={cur === i} onClick={() => go(i)}>
              {name}
            </button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a
            className="space-lang"
            href={switchPath(pathname, otherLang)}
            hrefLang={otherLang}
            lang={otherLang}
            onClick={(e) => {
              e.preventDefault();
              location.href = switchPath(pathname, otherLang) + location.hash;
            }}
          >
            {lang === "en" ? "عربي" : "EN"}
          </a>
          <button type="button" className="space-lang space-menu-btn" aria-expanded={menu} aria-label={menu ? s.menu.close : s.menu.open} onClick={() => setMenu((m) => !m)}>
            {menu ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </header>

      <main>
        {SLIDE_COMPONENTS.map((C, i) => (
          <C key={SLIDES[i]} index={i} active={cur === i} go={go} openProject={setProject} />
        ))}
      </main>

      <nav className="space-sheet" data-open={menu} aria-label={s.menu.label} aria-hidden={!menu} inert={!menu} data-ui>
        {s.slides.map((name, i) => (
          <button key={name} type="button" aria-current={cur === i} onClick={() => go(i)}>
            {name}
            <small>{s.bodies[i]}</small>
          </button>
        ))}
      </nav>

      <footer className="space-footer">
        <span className="space-hint-wide">{s.hint}</span>
        <div className="space-dots" data-ui>
          {s.slides.map((name, i) => (
            <button key={name} type="button" aria-current={cur === i} aria-label={s.goTo(name)} onClick={() => go(i)} />
          ))}
        </div>
        <span className="space-credit">{s.loader.credit}</span>
      </footer>

      <CaseModal slug={project} onClose={closeProject} />
      <SpaceLoader progress={progress} loaded={loaded} onFinish={() => setIntro(false)} />
    </div>
  );
}
