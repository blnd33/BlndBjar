import Image from "next/image";
import type { Project } from "@/data/site";

/**
 * Shows the project's first screenshot. Until you add screenshots,
 * it shows the brand logo (if any) or a stylized browser-window placeholder in the project colors.
 */
export default function ProjectCover({
  project,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
}) {
  const [c1, c2] = project.colors;
  if (project.images[0]) {
    return (
      <Image
        src={project.images[0]}
        alt={`${project.title} screenshot`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top transition duration-700 group-hover:scale-105"
      />
    );
  }
  if (project.logo) {
    return (
      <div
        className="absolute inset-0 grid place-items-center overflow-hidden"
        style={{ background: `radial-gradient(120% 120% at 0% 0%, ${c1}55, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${c2}55, transparent 55%), #0b0f15` }}
      >
        <div className="bg-grid absolute inset-0 opacity-40" />
        <div
          className={`relative grid aspect-square w-[38%] max-w-64 place-items-center rounded-[22%] border p-[6%] shadow-2xl transition duration-700 group-hover:scale-105 ${
            project.logoBg === "light" ? "border-black/5 bg-white" : "border-white/10 bg-black/80"
          }`}
        >
          <Image src={project.logo} alt={`${project.client ?? project.title} logo`} width={256} height={256} priority={priority} className="h-full w-full object-contain" />
        </div>
      </div>
    );
  }
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${c1}55, transparent 50%), radial-gradient(120% 120% at 100% 100%, ${c2}55, transparent 50%), #0b0f15` }}
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-x-[10%] bottom-0 top-[14%] rounded-t-xl border border-white/10 bg-black/50 shadow-2xl backdrop-blur transition duration-700 group-hover:-translate-y-2 group-hover:scale-[1.02]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-red-400/70" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
          <span className="h-2 w-2 rounded-full bg-green-400/70" />
          <span className="ml-3 h-3 flex-1 rounded bg-white/5" />
        </div>
        <div className="space-y-3 p-4">
          <div className="h-3 w-1/2 rounded" style={{ background: `linear-gradient(90deg, ${c1}, ${c2})` }} />
          <div className="h-2 w-3/4 rounded bg-white/10" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/3] rounded-md border border-white/5 bg-white/5" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
