"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { audiences, type Evidence } from "@/content/audiences";
import { mailto, profile } from "@/content/profile";
import { isTodo } from "@/content/types";
import { Tick } from "@/components/ui/icons";
import { SmartLink } from "@/components/ui/smart-link";
import { isCalm } from "@/lib/calm";
import { useReducedMotion } from "@/lib/hooks";

function EvidenceCard({ evidence, n }: { evidence: Evidence; n: number }) {
  const { link } = evidence;
  const pending = isTodo(link.href);
  const href = pending ? (link.fallback?.href ?? "/#contact") : (link.href as string);
  const label = pending ? (link.fallback?.label ?? link.label) : link.label;
  return (
    <div className="card chk" data-card>
      <div className="in">
        <span className="tk">
          <Tick delay={n * 0.12 + 0.15} />
        </span>
        <h3>{evidence.title}</h3>
        <p>{evidence.proof}</p>
        <SmartLink href={href} newTab={!pending && link.external}>
          {label} <span aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </div>
  );
}

/**
 * "Who's visiting?" tabs. Autoplays every 7s with a progress line, only while
 * the section is at least 35% visible; any click, focus or pointerdown inside
 * stops it for good. Every panel is in the server HTML (inactive ones hidden).
 */
export function AudienceSwitcher() {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = !stopped && visible && !reduce;

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      if (isCalm() || document.hidden) return;
      setActive((a) => (a + 1) % audiences.length);
      setCycle((c) => c + 1);
    }, 7000);
    return () => window.clearInterval(t);
  }, [running]);

  const select = (i: number) => {
    setStopped(true);
    setActive(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (active + (e.key === "ArrowRight" ? 1 : audiences.length - 1)) % audiences.length;
    select(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <div ref={ref}>
      <div className={`tabs${running ? " auto" : ""}`} role="tablist" aria-label="Choose who you are">
        {audiences.map((a, i) => (
          <button
            key={a.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`tab-${a.id}`}
            className="tab"
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`panel-${a.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={onKeyDown}
          >
            {a.tab}
            <i key={i === active ? `on-${cycle}-${running}` : "off"} aria-hidden="true" />
          </button>
        ))}
      </div>
      {audiences.map((a, i) => (
        <div
          key={a.id}
          id={`panel-${a.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${a.id}`}
          hidden={i !== active}
          onPointerDown={() => setStopped(true)}
          onFocus={() => setStopped(true)}
        >
          <div className="panel swap">
            <div className="checks">
              {a.evidence.map((ev, n) => (
                <EvidenceCard evidence={ev} n={n} key={ev.title} />
              ))}
            </div>
            <div className="card ctab" data-card>
              <div className="in">
                <small>{a.small}</small>
                <h3 className="gt">{a.title}</h3>
                <p>{a.paragraph}</p>
                <dl>
                  {a.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <a className="btn shine" href={mailto(a.cta.subject)} data-magnetic="">
                  {a.cta.label}
                </a>
                <p className="ctmail">{profile.email}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
