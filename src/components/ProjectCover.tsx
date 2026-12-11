import Image from "next/image";
import type { Project } from "@/data/site";

/**
 * Shows the project's first screenshot. Until screenshots exist, it shows a blueprint sheet:
 * the client's logo (if any) or the project name, drawn on grid paper with a title block.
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
  if (project.images[0]) {
    return (
      <Image
        src={project.images[0]}
        alt={project.title}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />
    );
  }
  return (
    <div className="blueprint absolute inset-0 overflow-hidden">
      <div aria-hidden className="absolute inset-[6%] border border-blue/40" />
      {project.logo ? (
        <div className="absolute inset-0 grid place-items-center">
          <div
            className={`relative grid aspect-square w-[32%] max-w-52 place-items-center rounded-[4px] p-[5%] shadow-[0_14px_24px_-16px_rgba(23,24,26,0.6)] transition duration-700 group-hover:scale-[1.04] ${
              project.logoBg === "light" ? "bg-white" : "bg-asphalt"
            }`}
          >
            <Image src={project.logo} alt={project.client ?? project.title} width={256} height={256} priority={priority} className="h-full w-full object-contain" />
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center px-[12%] text-center">
          <span className="type-board text-[clamp(1.6rem,4vw,2.8rem)] leading-none text-blue">{project.title}</span>
        </div>
      )}
      <div aria-hidden className="absolute bottom-[6%] end-[6%] border-s border-t border-blue/40 bg-board px-3 py-1.5 font-mono text-[10px] leading-tight text-blue">
        <span className="block">{project.slug}</span>
        <span className="block">{project.year}</span>
      </div>
    </div>
  );
}
