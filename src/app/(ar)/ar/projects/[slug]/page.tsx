import ProjectView, { projectMetadata, projectParams } from "@/components/views/ProjectView";

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<"/ar/projects/[slug]">) {
  return projectMetadata("ar", (await params).slug);
}

export default function ProjectPage({ params }: PageProps<"/ar/projects/[slug]">) {
  return <ProjectView lang="ar" slug={params.then((p) => p.slug)} />;
}
