import { expect, test, type Page } from "@playwright/test";

const ready = async (page: Page, path = "/") => {
  await page.goto(path, { waitUntil: "networkidle" });
  // The palette loads lazily after hydration; wait until it is listening.
  await expect(page.locator("html")).toHaveAttribute("data-palette", "ready");
};

const palette = (page: Page) => page.getByRole("dialog", { name: "Quick actions" });

test.describe("command palette", () => {
  for (const combo of ["Control+k", "Meta+k"]) {
    test(`${combo} opens it; typing "next" and Enter opens NextOffer`, async ({ page }) => {
      await ready(page);
      await page.keyboard.press(combo);
      await expect(palette(page)).toBeVisible();
      await page.keyboard.type("next");
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/work\/nextoffer$/);
      await expect(page.locator("h1")).toHaveText("NextOffer");
    });
  }

  test("Esc closes it and returns focus to the opener", async ({ page }) => {
    await ready(page);
    const opener = page.getByRole("button", { name: /Quick actions/ });
    await opener.click();
    await expect(palette(page)).toBeVisible();
    await expect(page.getByRole("combobox")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("combobox"), "focus stays trapped in the dialog").toBeFocused();
    await page.keyboard.press("Escape");
    await expect(palette(page)).toHaveCount(0);
    await expect(opener).toBeFocused();
  });

  test("shows the empty state when nothing matches", async ({ page }) => {
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("zzzz");
    await expect(palette(page)).toContainText('No match. Try "NextOffer" or "email".');
  });

  test("Go to scrolls to the section on the home page", async ({ page }) => {
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("time zone");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#overlap$/);
    await expect(page.locator("#overlap h2")).toBeInViewport();
  });
});

test.describe("who's visiting tabs", () => {
  test("autoplay advances while visible; a click switches the panel and stops it", async ({ page }) => {
    await page.clock.install();
    await ready(page);
    await page.locator("#hire").scrollIntoViewIfNeeded();
    const tablist = page.getByRole("tablist", { name: "Choose who you are" });
    await expect(tablist).toHaveClass(/\bauto\b/);

    await page.clock.runFor(7100);
    await expect(page.getByRole("tab", { name: "Startup founder" })).toHaveAttribute("aria-selected", "true");

    await page.getByRole("tab", { name: "Freelance client" }).click();
    await expect(page.getByRole("tabpanel", { name: "Freelance client" })).toBeVisible();
    await expect(page.getByRole("tabpanel", { name: "Freelance client" })).toContainText(
      "A project with a clear outcome",
    );
    await expect(tablist).not.toHaveClass(/\bauto\b/);

    await page.clock.runFor(15000);
    await expect(page.getByRole("tab", { name: "Freelance client" })).toHaveAttribute("aria-selected", "true");
  });

  test("arrow keys move between tabs", async ({ page }) => {
    await ready(page);
    const first = page.getByRole("tab", { name: "Hiring manager" });
    await first.focus();
    await page.keyboard.press("ArrowRight");
    const second = page.getByRole("tab", { name: "Startup founder" });
    await expect(second).toHaveAttribute("aria-selected", "true");
    await expect(second).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByRole("tab", { name: "Solo founder" })).toHaveAttribute("aria-selected", "true");
  });

  test("the 3D site card falls back to 'Ask for the link' until its URL is set", async ({ page }) => {
    await ready(page);
    await page.getByRole("tab", { name: "Freelance client" }).click();
    const panel = page.getByRole("tabpanel", { name: "Freelance client" });
    await expect(panel.getByRole("link", { name: /Ask for the link/ })).toHaveAttribute("href", "/#contact");
  });
});

test.describe("calm mode", () => {
  test("toggles html.calm and survives a reload", async ({ page }) => {
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("calm");
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveClass(/\bcalm\b/);
    await expect(page.getByRole("status")).toContainText("Calm mode on: everything is still");

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveClass(/\bcalm\b/);
    await expect(page.locator("html")).toHaveAttribute("data-palette", "ready");
    const playing = await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((a) => a.constructor.name === "CSSAnimation" && a.playState === "running").length,
    );
    expect(playing, "every CSS animation is paused in calm mode").toBe(0);

    await page.keyboard.press("Control+k");
    await page.keyboard.type("calm");
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).not.toHaveClass(/\bcalm\b/);
    await expect(page.getByRole("status")).toContainText("Calm mode off");
  });
});

test.describe("time zone overlap (mocked dates)", () => {
  const expectRow = async (page: Page, city: string, label: string) => {
    const row = page.locator(".tzr", { has: page.locator("b", { hasText: new RegExp(`^${city}`) }) });
    await expect(row.locator(".ovh")).toHaveText(label);
  };

  test("winter: London and New York on standard time", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-01-15T06:30:00Z"));
    await ready(page);
    await page.locator("#overlap").scrollIntoViewIfNeeded();
    await expect(page.locator(".tzh")).toContainText("Now in Bengaluru: 12:00");
    await expectRow(page, "Bengaluru", "10h day");
    await expectRow(page, "London", "6.5h shared");
    await expectRow(page, "Berlin", "7.5h shared");
    await expectRow(page, "New York", "1.5h shared");
    await expectRow(page, "San Francisco", "async");
    await expectRow(page, "Singapore", "4.5h shared");
  });

  test("summer: daylight saving shifts Europe and the US an hour", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-07-15T06:30:00Z"));
    await ready(page);
    await page.locator("#overlap").scrollIntoViewIfNeeded();
    await expectRow(page, "London", "7.5h shared");
    await expectRow(page, "Berlin", "8.5h shared");
    await expectRow(page, "New York", "2.5h shared");
    await expectRow(page, "San Francisco", "async");
    await expectRow(page, "Singapore", "4.5h shared");
  });

  test.describe("visitor outside the listed cities", () => {
    test.use({ timezoneId: "America/Chicago" });
    test("gets their own highlighted row", async ({ page }) => {
      await page.clock.setFixedTime(new Date("2026-01-15T06:30:00Z"));
      await ready(page);
      const row = page.locator(".tzr.you");
      await expect(row).toContainText("You, Chicago");
      await expect(row.locator(".ovh")).toHaveText("0.5h shared");
    });
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("shows every final state with no running loops", async ({ page }) => {
    await ready(page);
    await page.evaluate(async () => {
      for (let y = 0; y <= document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
    });
    const hidden = await page.evaluate(
      () => [...document.querySelectorAll(".rv")].filter((el) => getComputedStyle(el).opacity !== "1").length,
    );
    expect(hidden, "all revealed content is visible").toBe(0);
    await expect(page.locator(".term")).toContainText("deploy site with today's pool");
    await expect(page.locator(".st.lit")).toHaveCount(4);
    await expect(page.locator(".beams svg path[stroke='url(#beam-grad)']")).toHaveCount(0);

    const running = await page.evaluate(
      () => document.getAnimations().filter((a) => a.playState === "running").length,
    );
    expect(running, "no CSS animations").toBe(0);

    const feed = page.locator(".feed").first();
    const before = await feed.innerText();
    await page.waitForTimeout(2500);
    expect(await feed.innerText(), "job feed is still").toBe(before);
    await expect(page.locator(".rot")).toHaveText("run themselves");
    await expect(page.locator(".cglow")).toBeHidden();
  });
});

test.describe("extras", () => {
  test("blueprint mode labels each section with its content file", async ({ page }) => {
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("blueprint");
    await page.keyboard.press("Enter");
    await expect(page.locator("html")).toHaveClass(/\bblueprint\b/);
    const label = await page.locator("#work").evaluate((el) => getComputedStyle(el, "::after").content);
    expect(label).toContain("content/projects");
  });

  test("make a wish shows tonight's moon phase", async ({ page }) => {
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("wish");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).toContainText(/Tonight's moon: .+, \d+% lit\. Make a wish\./);
  });

  test("copy candidate summary puts a recruiter-ready summary on the clipboard", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await ready(page);
    await page.keyboard.press("Control+k");
    await page.keyboard.type("candidate");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).toContainText("Candidate summary copied");
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain("Sangamesh Lingshetty, Full Stack AI Engineer");
    expect(text).toContain("sangameshlingshetty@gmail.com");
  });

  test("project cards navigate with real routes and the next-project card cycles", async ({ page }) => {
    await ready(page);
    await page.locator("a.card.c-dl").click();
    await expect(page).toHaveURL(/\/work\/deeplock$/);
    await expect(page.locator("h1")).toHaveText("DeepLock");
    await page.locator("a.nextp").click();
    await expect(page).toHaveURL(/\/work\/ai-shortlist-recovery$/);
    await page.locator("a.nextp").click();
    await expect(page).toHaveURL(/\/work\/nextoffer$/);
    await page.getByRole("link", { name: "All projects" }).click();
    await expect(page).toHaveURL(/\/#work$/);
  });
});
