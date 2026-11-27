import { marqueeRows } from "@/content/stack";
import { Marquee } from "@/components/ui/marquee";

/** Two opposite-scrolling rows (38s and 44s), paused on hover. */
export function Stack() {
  return (
    <section className="stack" aria-label="Tech stack" data-anim data-src="content/stack.ts">
      <Marquee items={marqueeRows[0]} />
      <Marquee items={marqueeRows[1]} reverse style={{ marginTop: 12 }} />
    </section>
  );
}
