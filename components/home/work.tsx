import Image from "next/image";

import {
  aiShortlistRecovery,
  deeplock,
  nextoffer,
  nextofferFeed,
  nextofferTerminal,
  projectHref,
  sideWork,
  sideWorkSection,
  workSection,
} from "@/content/projects";
import { filled } from "@/content/types";
import { JobFeed } from "@/components/ui/animated-list";
import { ArrowUpRight } from "@/components/ui/icons";
import { PhoneMock } from "@/components/ui/phone-mock";
import { ResumeScan } from "@/components/ui/resume-scan";
import { Tag } from "@/components/ui/tag";
import { Terminal } from "@/components/ui/terminal";
import { TransitionLink } from "@/components/ui/transition-link";

import { SectionIntro } from "./section-intro";

function OpenIcon() {
  return (
    <span className="open" aria-hidden="true">
      <ArrowUpRight />
    </span>
  );
}

/** "Client and side work": each entry renders only once its URL is filled in content/projects/side-work.ts. */
function SideWork() {
  const ready = sideWork.filter((s) => filled(s.url));
  if (!ready.length) return null;
  return (
    <div className="side">
      {ready.map((s) => {
        const name = filled(s.name);
        const shot = filled(s.screenshot);
        const stack = filled(s.stack);
        const kind = filled(s.kind);
        return (
          <a key={s.id} className="card rv" data-card href={filled(s.url)} target="_blank" rel="noopener noreferrer">
            <div className="in">
              {shot ? <Image src={shot} alt="" width={160} height={100} /> : null}
              <div>
                <small>{[sideWorkSection.title, kind].filter(Boolean).join(" · ")}</small>
                <h3>{name ?? filled(s.url)}</h3>
                {stack ? (
                  <div className="ptags" style={{ marginTop: 0 }}>
                    {stack.map((t) => (
                      <Tag key={t} tag={{ label: t }} />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" data-src="content/projects/*.ts">
      <div className="wrap">
        <SectionIntro intro={workSection} />
        <div className="bento">
          <TransitionLink className="card c-no rv" href={projectHref(nextoffer.slug)} data-card data-anim>
            <article className="in">
              <OpenIcon />
              <h3>{nextoffer.name}</h3>
              <p className="desc">{nextoffer.card.desc}</p>
              <JobFeed rows={nextofferFeed.rows} ariaLabel={nextofferFeed.ariaLabel} scoreSuffix={nextofferFeed.scoreSuffix} />
              <div className="meta">
                {nextoffer.card.tags.map((t) => (
                  <Tag key={t.label} tag={t} />
                ))}
              </div>
            </article>
          </TransitionLink>

          <TransitionLink className="card c-dl rv" href={projectHref(deeplock.slug)} data-card data-anim>
            <article className="in">
              <OpenIcon />
              <h3>{deeplock.name}</h3>
              <p className="desc">{deeplock.card.desc}</p>
              <PhoneMock />
              <div className="meta">
                {deeplock.card.tags.map((t) => (
                  <Tag key={t.label} tag={t} />
                ))}
              </div>
            </article>
          </TransitionLink>

          <TransitionLink
            className="card c-term rv"
            href={nextofferTerminal.href}
            data-card
            aria-label={nextofferTerminal.ariaLabel}
          >
            <div className="in">
              <div className="thead">
                <i />
                <i />
                <i />
                <span>{nextofferTerminal.title}</span>
              </div>
              <Terminal lines={nextofferTerminal.lines} />
            </div>
          </TransitionLink>

          <TransitionLink className="card c-ai rv" href={projectHref(aiShortlistRecovery.slug)} data-card data-anim>
            <article className="in">
              <OpenIcon />
              <div className="ai-in">
                <div>
                  <h3>{aiShortlistRecovery.name}</h3>
                  <p className="desc">{aiShortlistRecovery.card.desc}</p>
                  <div className="meta" style={{ marginTop: 0 }}>
                    {aiShortlistRecovery.card.tags.map((t) => (
                      <Tag key={t.label} tag={t} />
                    ))}
                  </div>
                </div>
                <ResumeScan />
              </div>
            </article>
          </TransitionLink>
        </div>
        <SideWork />
      </div>
    </section>
  );
}
