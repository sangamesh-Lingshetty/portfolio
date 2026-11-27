import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getProject, projectHref, projects } from "@/content/projects";
import { seo } from "@/content/site";
import { ProjectPage } from "@/components/project/project-page";
import { projectJsonLd } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.seo.title}${seo.titleSuffix}`;
  return {
    title,
    description: project.seo.description,
    alternates: { canonical: projectHref(project.slug) },
    openGraph: {
      type: "article",
      url: projectHref(project.slug),
      title,
      description: project.seo.description,
    },
    twitter: { card: "summary_large_image", title, description: project.seo.description },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const jsonLd = projectJsonLd(project);
  return (
    <main id="main" className="view">
      <ProjectPage project={project} />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      ) : null}
    </main>
  );
}
