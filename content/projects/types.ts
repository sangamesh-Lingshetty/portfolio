import type { Link, Maybe, Stat, Tag } from "../types";

/** The large visual card on a project page (and the matching bento card visual). */
export type ProjectVisual =
  | { readonly kind: "feed"; readonly height: number }
  | { readonly kind: "phone" }
  | { readonly kind: "scan"; readonly cards: number };

export type CardItem = { readonly title: string; readonly body: string };

export type MeasureRow =
  | {
      readonly kind: "range";
      readonly label: string;
      readonly before: number;
      readonly after: number;
      readonly note: string;
    }
  | { readonly kind: "text"; readonly label: string; readonly before: string; readonly after: string };

/**
 * One content block in a project page body. Each renders with its own H2 and
 * blur-fades in. New details are added as new blocks; the template never changes.
 * `id` doubles as the in-page anchor, e.g. /work/nextoffer#how-a-run-works.
 */
export type Block = { readonly id: string; readonly title: string } & (
  | {
      /** Always the first block: "What this shows a hiring team". */
      readonly kind: "shows";
      readonly text: Maybe<string>;
      readonly tags: Maybe<readonly string[]>;
    }
  | { readonly kind: "prose"; readonly paragraphs: readonly string[]; readonly muted?: string }
  | { readonly kind: "steps"; readonly steps: readonly CardItem[] }
  | {
      readonly kind: "measures";
      readonly note: string;
      readonly rows: readonly MeasureRow[];
    }
  | { readonly kind: "cards"; readonly cards: readonly CardItem[] }
  | { readonly kind: "tags"; readonly tags: readonly string[] }
  | {
      readonly kind: "quotes";
      readonly quotes: readonly { readonly text: string; readonly source: string }[];
    }
  | { readonly kind: "status"; readonly paragraphs: readonly string[]; readonly showEmail: boolean }
);

export type BentoSize = { readonly cols: 1 | 2; readonly rows: 1 | 2 };

export type Project = {
  readonly slug: string;
  readonly name: string;
  readonly status: "live" | "in-progress";
  /** Short hint shown next to the project in the ⌘K palette. */
  readonly paletteHint: string;

  // Project page, in template order.
  readonly summary: string;
  readonly tags: readonly Tag[];
  /** The first action renders as the primary button. */
  readonly actions: readonly Link[];
  readonly stats: readonly Stat[];
  readonly visual: ProjectVisual;
  readonly blocks: readonly Block[];

  /** Home bento card. */
  readonly card: { readonly size: BentoSize; readonly desc: string; readonly tags: readonly Tag[] };

  readonly seo: { readonly title: string; readonly description: string };

  /** JSON-LD for this project, authored by the Person. `null` renders no project schema. */
  readonly schema: null | {
    readonly type: "WebApplication" | "MobileApplication";
    readonly url: string;
    readonly operatingSystem?: string;
  };

  /** Open TODO(sangamesh) items for this project. Never rendered. */
  readonly todos: readonly string[];
};
