// Server-only: uses node:fs. Import from server components and route handlers only.
import fs from "node:fs";
import path from "node:path";

import { experience } from "@/content/experience";
import { howCards } from "@/content/how-i-work";
import { hero } from "@/content/hero";
import { profile } from "@/content/profile";
import { projectHref, projects, type Project } from "@/content/projects";
import { aiSummary, seo } from "@/content/site";
import { skillGroups } from "@/content/stack";
import { filled, formatHour, formatStat, richTextPlain } from "@/content/types";

/** Absolute URL on the canonical site. */
export const absoluteUrl = (pathname = "/"): string => new URL(pathname, profile.site.url).toString();

/** True when public/resume.pdf exists at build time; the resume button and links render only then. */
export function resumePdfExists(): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", profile.resumePath.replace(/^\//, "")));
}

const personId = absoluteUrl("/#person");

/** Root-layout JSON-LD: Person + ProfilePage. */
export function siteJsonLd() {
  const sameAs = [profile.links.linkedin, profile.links.github, filled(profile.links.playDeveloper)].filter(
    (url): url is string => Boolean(url),
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.title,
        description: aiSummary,
        url: absoluteUrl("/"),
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location.city,
          addressRegion: profile.location.region,
          addressCountry: profile.location.countryCode,
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
        worksFor: {
          "@type": "EmployeeRole",
          roleName: experience.role,
          startDate: experience.start,
          worksFor: { "@type": "Organization", name: experience.company },
        },
        sameAs,
        knowsAbout: profile.knowsAbout,
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/#profile"),
        url: absoluteUrl("/"),
        name: seo.home.title,
        description: seo.home.description,
        mainEntity: { "@id": personId },
      },
    ],
  };
}

/** Per-project JSON-LD (WebApplication / MobileApplication), authored by the Person. */
export function projectJsonLd(project: Project) {
  if (!project.schema) return null;
  return {
    "@context": "https://schema.org",
    "@type": project.schema.type,
    name: project.name,
    description: project.summary,
    url: project.schema.url,
    ...(project.schema.operatingSystem ? { operatingSystem: project.schema.operatingSystem } : {}),
    author: { "@type": "Person", "@id": personId, name: profile.name },
    mainEntityOfPage: absoluteUrl(projectHref(project.slug)),
  };
}

const hours = `${formatHour(profile.workHours[0])} to ${formatHour(profile.workHours[1])} ${profile.timezone.abbr}`;

/** /llms.txt, generated at build time from content/. */
export function buildLlmsTxt(): string {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${aiSummary}`,
    "",
    "## Key facts",
    "",
    `- Title: ${profile.title}`,
    `- Location: ${profile.location.city}, ${profile.location.country}`,
    `- Time zone: ${profile.timezone.abbr} (${profile.timezone.offset}); working hours ${hours}`,
    `- Availability: ${profile.availability}`,
    `- AI tools: ${profile.aiTools.join(", ")}; they draft ${profile.aiShare} of his daily code, which he designs, reviews and owns`,
    `- Current role: ${experience.role} at ${experience.company} (${experience.periodLabel}), ${experience.location}`,
    `- Education: ${profile.education.degree}, ${profile.education.school}, ${profile.education.year}`,
    `- Email: ${profile.email}`,
    "",
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): ${seo.home.description}`,
    ...projects.map((p) => `- [${p.name}](${absoluteUrl(projectHref(p.slug))}): ${p.summary}`),
    "",
    "## Resume",
    "",
    `- [Resume (Markdown)](${absoluteUrl("/resume.md")})`,
    ...(resumePdfExists() ? [`- [Resume (PDF)](${absoluteUrl(profile.resumePath)})`] : []),
    "",
    "## Profiles",
    "",
    `- [LinkedIn](${profile.links.linkedin})`,
    `- [GitHub](${profile.links.github})`,
    "",
  ];
  return lines.join("\n");
}

const projectStatsLine = (p: Project) =>
  p.stats.length ? p.stats.map((s) => `${formatStat(s)} ${s.label}`).join(" · ") : "";

/** /resume.md, generated at build time from content/. */
export function buildResumeMd(): string {
  const out: string[] = [
    `# ${profile.name}`,
    "",
    `**${profile.title}** · ${profile.location.city}, ${profile.location.country} (${profile.timezone.abbr}, ${profile.timezone.offset})`,
    "",
    `${profile.email} · [LinkedIn](${profile.links.linkedin}) · [GitHub](${profile.links.github}) · [Website](${absoluteUrl("/")})`,
    "",
    `${profile.availability}.`,
    "",
    "## Summary",
    "",
    richTextPlain(hero.lead),
    "",
    "## Experience",
    "",
    `### ${experience.role}, ${experience.company}`,
    "",
    `${experience.location} · ${experience.periodLabel}`,
    "",
    ...experience.points.map((p) => `- ${p}`),
    `- ${experience.award}`,
    "",
    "## Projects",
    "",
  ];
  for (const p of projects) {
    out.push(`### ${p.name}${p.status === "in-progress" ? " (in progress)" : ""}`, "", p.summary, "");
    const stats = projectStatsLine(p);
    if (stats) out.push(stats, "");
    const links = p.actions.filter((a) => a.external).map((a) => `[${a.label}](${a.href})`);
    out.push(`[Case study](${absoluteUrl(projectHref(p.slug))})${links.length ? ` · ${links.join(" · ")}` : ""}`, "");
  }
  out.push("## Skills", "", ...skillGroups.map((g) => `- **${g.name}:** ${g.items.join(", ")}`), "");
  out.push("## How I work", "", ...howCards.map((c) => `- **${c.title}:** ${c.body}`), "");
  out.push(
    "## Education",
    "",
    `${profile.education.degree}, ${profile.education.school}, ${profile.education.year}`,
    "",
  );
  return out.join("\n");
}
