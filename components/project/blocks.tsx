import type { Block, MeasureRow } from "@/content/projects";
import { mailto, profile } from "@/content/profile";
import { isTodo } from "@/content/types";

function Measure({ row }: { row: MeasureRow }) {
  if (row.kind === "text") {
    return (
      <div className="card" data-card>
        <div className="in">
          <div className="lab">{row.label}</div>
          <div className="vals" style={{ marginTop: 0 }}>
            <span>{row.before} before</span>
            <span>
              <b>{row.after} after</b>
            </span>
          </div>
        </div>
      </div>
    );
  }
  const max = Math.max(row.before, row.after) * 1.08;
  const a = (row.before / max) * 100;
  const b = (row.after / max) * 100;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return (
    <div className="card" data-card>
      <div className="in">
        <div className="lab">{row.label}</div>
        <div className="tr" aria-hidden="true">
          <div className="bar" style={{ left: `${lo}%`, width: `${hi - lo}%` }} />
          <div className="pt" style={{ left: `${a}%` }} />
          <div className="pt after" style={{ left: `${b}%` }} />
        </div>
        <div className="vals">
          <span>{row.before} before</span>
          <span>
            <b>{row.after} after</b>, {row.note}
          </span>
        </div>
      </div>
    </div>
  );
}

function BlockBody({ block }: { block: Block }) {
  switch (block.kind) {
    case "shows": {
      if (isTodo(block.text)) return null;
      const tags = isTodo(block.tags) ? [] : block.tags;
      return (
        <div className="card signal" data-card>
          <div className="in">
            <p>{block.text}</p>
            {tags.length ? (
              <ul>
                {tags.map((t) => (
                  <li className="tag" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      );
    }
    case "prose":
      return (
        <>
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {block.muted ? <p className="mute">{block.muted}</p> : null}
        </>
      );
    case "steps":
      return (
        <div className="steps">
          {block.steps.map((s, i) => (
            <div className="card" data-card key={s.title}>
              <div className="in">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    case "measures":
      return (
        <>
          <p className="mute" style={{ fontSize: 15 }}>
            {block.note}
          </p>
          <div className="db">
            {block.rows.map((r) => (
              <Measure row={r} key={r.label} />
            ))}
          </div>
        </>
      );
    case "cards":
      return (
        <div className="g3">
          {block.cards.map((c) => (
            <div className="card" data-card key={c.title}>
              <div className="in">
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case "tags":
      return (
        <div className="ptags" style={{ marginTop: 0 }}>
          {block.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      );
    case "quotes":
      return (
        <div className="qs">
          {block.quotes.map((q) => (
            <figure className="card" data-card key={q.text} style={{ margin: 0 }}>
              <div className="in">
                <q>{q.text}</q>
                <span>{q.source}</span>
              </div>
            </figure>
          ))}
        </div>
      );
    case "status":
      return (
        <>
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {block.showEmail ? (
            <p className="mute">
              <a href={mailto()}>{profile.email}</a>
            </p>
          ) : null}
        </>
      );
  }
}

/** Whether a block has anything to show (a "shows" block waiting on a TODO renders nothing, heading included). */
export const blockVisible = (block: Block) => !(block.kind === "shows" && isTodo(block.text));

export function ProjectBlock({ block, slug }: { block: Block; slug: string }) {
  return (
    <div className="blk2 rv" id={block.id} data-src={`content/projects/${slug}.ts → ${block.id}`}>
      <h2 className="gt">{block.title}</h2>
      <BlockBody block={block} />
    </div>
  );
}
