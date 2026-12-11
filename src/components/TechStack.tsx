import { Boxes } from "lucide-react";
import type { SimpleIcon } from "simple-icons";
import { Reveal } from "@/components/ui";
import { getTech, groupStack, techColor } from "@/data/tech";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";

/** A technology's logo (brand color), or a generic icon when there's no logo for it. */
export function TechLogo({ icon, className = "h-5 w-5" }: { icon?: SimpleIcon; className?: string }) {
  if (!icon) return <Boxes className={`${className} text-blue`} aria-hidden />;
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

/** "Built with": the project's stack grouped into Frontend / Backend / Database / …, one ruled board each. */
export default function TechStack({ lang, stack }: { lang: Lang; stack: string[] }) {
  const groups = groupStack(stack);
  const t = dictionaries[lang];
  return (
    <section aria-labelledby="built-with">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="built-with" className="type-board text-4xl sm:text-5xl">
          {t.project.builtWith}
        </h2>
        <p className="font-mono text-sm text-ink-2">{t.project.technologies(stack.length)}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <Reveal key={g.category} kind="board" delay={gi * 0.08} className="board p-5">
            <h3 className="type-board mb-3 text-xl">{t.techCategories[g.category]}</h3>
            <ul className="border-t border-rule">
              {g.items.map((item) => (
                <li key={item.name} className="flex items-center gap-3 border-b border-rule py-2.5">
                  <TechLogo icon={item.icon} className="h-5 w-5 shrink-0" />
                  <span className="font-medium">{item.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
