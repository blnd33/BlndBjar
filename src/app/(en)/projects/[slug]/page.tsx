import ProjectView, { projectMetadata, projectParams } from "@/components/views/ProjectView";

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  return projectMetadata("en", (await params).slug);
}

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return <ProjectView lang="en" slug={params.then((p) => p.slug)} />;
}
