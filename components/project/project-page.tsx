import { nextofferFeed, nextProject, projectHref, type Project } from "@/content/projects";
import { Footer } from "@/components/chrome/footer";
import { JobFeed } from "@/components/ui/animated-list";
import { ArrowLeft, ArrowUpRight } from "@/components/ui/icons";
import { NumberTicker } from "@/components/ui/number-ticker";
import { PhoneMock } from "@/components/ui/phone-mock";
import { ResumeScan } from "@/components/ui/resume-scan";
import { ShimmerLink } from "@/components/ui/shimmer-button";
import { Tag } from "@/components/ui/tag";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { TransitionLink } from "@/components/ui/transition-link";

import { blockVisible, ProjectBlock } from "./blocks";

function Visual({ project }: { project: Project }) {
  const v = project.visual;
  if (v.kind === "feed")
    return <JobFeed rows={nextofferFeed.rows} ariaLabel={nextofferFeed.ariaLabel} scoreSuffix={nextofferFeed.scoreSuffix} />;
  if (v.kind === "phone") return <PhoneMock />;
  return <ResumeScan cards={v.cards} />;
}

/**
 * Project template, in order: crumb, title, summary, tags, actions, stats,
 * visual, tracing-beam body of blocks, next project, footer.
 */
export function ProjectPage({ project }: { project: Project }) {
  const next = nextProject(project.slug);
  const blocks = project.blocks.filter(blockVisible);
  return (
    <article className="wrap pv" data-src={`content/projects/${project.slug}.ts`}>
      <TransitionLink className="crumb" href="/#work">
        <ArrowLeft />
        All projects
      </TransitionLink>
      <h1 className="ptitle gt">{project.name}</h1>
      <p className="pline">{project.summary}</p>
      <div className="ptags">
        {project.tags.map((t) => (
          <Tag key={t.label} tag={t} />
        ))}
      </div>
      <div className="acts pacts">
        {project.actions.map((a, i) => (
          <ShimmerLink key={a.label} href={a.href} ghost={i > 0}>
            {a.label}
          </ShimmerLink>
        ))}
      </div>
      {project.stats.length ? (
        <div className="stats">
          {project.stats.map((s) => (
            <div className="card rv" data-card key={s.label}>
              <div className="in">
                <NumberTicker stat={s} />
                <span>{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      ) : null}
      <div className="card hero-vis rv" data-card data-anim>
        <div className="in">
          <Visual project={project} />
        </div>
      </div>
      <div className="body">
        <TracingBeam targetId="blocks" />
        <div id="blocks">
          {blocks.map((b) => (
            <ProjectBlock block={b} slug={project.slug} key={b.id} />
          ))}
        </div>
      </div>
      <TransitionLink className="card nextp" href={projectHref(next.slug)} data-card>
        <div className="in">
          <span className="open" aria-hidden="true">
            <ArrowUpRight />
          </span>
          <small>Next project</small>
          <h3 className="gt">{next.name}</h3>
        </div>
      </TransitionLink>
      <Footer />
    </article>
  );
}
