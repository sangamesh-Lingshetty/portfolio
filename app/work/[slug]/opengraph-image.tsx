import { getProject, projects } from "@/content/projects";
import { seo } from "@/content/site";
import { moonlitImage, OG_SIZE } from "@/lib/og";

export const alt = "Project by Sangamesh Lingshetty";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return moonlitImage({
    kicker: `${seo.og.name} · ${seo.og.title}`,
    heading: project?.name ?? seo.og.name,
    line: project?.seo.description,
  });
}
