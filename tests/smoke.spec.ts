import { expect, test, type Page } from "@playwright/test";

const ROUTES = ["/", "/work/nextoffer", "/work/deeplock", "/work/ai-shortlist-recovery"];

/**
 * body uses overflow-x: clip (as in the reference), so the page can never scroll
 * sideways. This also catches content that would be clipped: any visible text,
 * link, button or card poking outside the viewport. The marquee and the tab bar
 * overflow on purpose; decorative layers are aria-hidden.
 */
const clippedContent = (page: Page) =>
  page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out: string[] = [];
    document.querySelectorAll("main h1, main h2, main h3, main p, main a, main button, main li, main .card").forEach((el) => {
      if (el.closest(".mq, .tabs, [aria-hidden='true'], [hidden]")) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      if (r.left < -1 || r.right > vw + 1) out.push(`${el.tagName.toLowerCase()}.${el.className} (${Math.round(r.left)}→${Math.round(r.right)})`);
    });
    return out.slice(0, 5);
  });

for (const width of [390, 1366]) {
  for (const route of ROUTES) {
    test(`${route} renders with no console errors and no horizontal scroll at ${width}px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      page.on("pageerror", (e) => errors.push(e.message));

      await page.setViewportSize({ width, height: 900 });
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator("footer")).toContainText("Sangamesh Lingshetty, Bengaluru");

      // Scroll the whole page so every reveal, observer and lazy component runs.
      await page.evaluate(async () => {
        for (let y = 0; y <= document.documentElement.scrollHeight; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
      });
      await page.waitForTimeout(300);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, "page should not scroll horizontally").toBeLessThanOrEqual(0);
      expect(await clippedContent(page), "content outside the viewport").toEqual([]);
      expect(errors, "console errors").toEqual([]);
    });
  }
}

for (const width of [360, 768, 1024, 1920]) {
  test(`no horizontal scroll on any route at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBeLessThanOrEqual(0);
      expect(await clippedContent(page), `${route} at ${width}px`).toEqual([]);
    }
  });
}

test("unknown routes return the 404 page", async ({ page }) => {
  const res = await page.goto("/work/not-a-project");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Lost in the dark.");
});
