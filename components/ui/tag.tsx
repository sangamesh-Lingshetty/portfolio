import type { Tag as TagData, Tone } from "@/content/types";

const toneClass: Record<Tone, string> = {
  mint: " live",
  violet: " prog",
  cyan: " cyan",
  amber: " amber",
  neutral: "",
};

export function Tag({ tag, as: As = "span" }: { tag: TagData; as?: "span" | "li" }) {
  return <As className={`tag${toneClass[tag.tone ?? "neutral"]}`}>{tag.label}</As>;
}
