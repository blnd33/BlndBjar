import { Boxes } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import { Reveal } from "@/components/ui";
import { getTech, groupStack, techColor } from "@/data/tech";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";

/** A technology's logo (brand color), or a generic icon when there's no logo for it. */
export function TechLogo({ icon, className = "h-5 w-5" }: { icon?: SimpleIcon; className?: string }) {
  if (!icon) return <Boxes className={`${className} text-accent`} aria-hidden />;
  return (
    <svg viewBox="0 0 24 24" className={className} fill={techColor(icon)} aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

/** Small logo for a technology name, e.g. inside a chip. */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  return <TechLogo icon={getTech(name).icon} className={className} />;
}

/** "Built with" section: the project's stack grouped into Frontend / Backend / Database / … */
export default function TechStack({ lang, stack }: { lang: Lang; stack: string[] }) {
  const groups = groupStack(stack);
  const t = dictionaries[lang];
  return (
    <section aria-labelledby="built-with">
      <Reveal className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-sm text-accent">{t.project.techLabel}</p>
          <h2 id="built-with" className="font-display text-3xl font-bold sm:text-4xl">
            {t.project.builtWith}
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">{t.project.technologies(stack.length)}</p>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <Reveal key={g.category} delay={gi * 0.08} className="rounded-2xl border border-line bg-bg-elev/70 p-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">{t.techCategories[g.category]}</p>
            <ul className="space-y-2">
              {g.items.map((t) => (
                <li
                  key={t.name}
                  className="group flex items-center gap-3 rounded-xl border border-transparent bg-white/[0.03] px-3 py-2.5 transition hover:border-line hover:bg-white/[0.06]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-black/40 transition group-hover:scale-110">
                    <TechLogo icon={t.icon} />
                  </span>
                  <span className="text-sm font-medium">{t.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
