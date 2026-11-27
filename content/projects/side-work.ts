import { todo, type Maybe } from "../types";

/**
 * "Client and side work". Each entry renders only once its `url` is filled in.
 *
 * Found in the old repo (src/new.js), NOT used until Sangamesh confirms it:
 *   name "3D Shape Art", url https://www.3dshapeart.com/, tagged "CLIENT WORK",
 *   described as a business website for a Bengaluru custom 3D-printing brand
 *   (product categories, gallery, reviews, quote flow, WhatsApp contact).
 * The build prompt describes it differently ("interactive shapes and motion"),
 * so it stays a TODO until confirmed.
 */
export type SideWork = {
  readonly id: string;
  readonly name: Maybe<string>;
  readonly url: Maybe<string>;
  /** Path under /public, e.g. "/work/3d-site.jpg". */
  readonly screenshot: Maybe<string>;
  readonly stack: Maybe<readonly string[]>;
  readonly kind: Maybe<"Client work" | "Personal project">;
};

export const sideWorkSection = { title: "Client and side work" } as const;

export const threeDSite: SideWork = {
  id: "3d-shape-art",
  name: todo("3D shape art website: name"),
  url: todo("3D site URL"),
  screenshot: todo("3D shape art website: screenshot"),
  stack: todo("3D shape art website: stack"),
  kind: todo("3D shape art website: client or personal work"),
};

export const sideWork: readonly SideWork[] = [threeDSite];
