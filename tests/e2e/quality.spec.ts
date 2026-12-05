import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = ["/", "/courses/", "/contact/"];

for (const route of routes) {
  test.describe(route, () => {
    test("no axe violations in light and dark", async ({ page }) => {
      await page.goto(route);
      const light = await new AxeBuilder({ page }).analyze();
      expect(light.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
      await page.getByRole("button", { name: /switch to dark/i }).click();
      await expect(page.locator("html")).toHaveClass(/dark/);
      const dark = await new AxeBuilder({ page }).analyze();
      expect(dark.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    });

    test("no horizontal scroll at 360px, even with a very long word", async ({ page }, info) => {
      test.skip(info.project.name !== "mobile");
      await page.goto(route);
      await page.evaluate(() => {
        const el = document.querySelector("main h1, main h2, main h3");
        if (el) el.textContent = "Unterwasserfotografiekursfortgeschrittenezertifizierung";
      });
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(360);
    });
  });
}

test("every page has a unique title and a description", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  const titles = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    titles.add(await page.title());
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{20,}/);
  }
  expect(titles.size).toBe(routes.length);
});

test("no broken internal links or images", async ({ page, request }, info) => {
  test.skip(info.project.name !== "desktop");
  const seen = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href")!),
      ...[...document.querySelectorAll("img[src^='/']")].map((i) => i.getAttribute("src")!),
    ]);
    for (const u of urls) seen.add(u);
  }
  for (const u of seen) {
    const res = await request.get(u);
    expect(res.status(), u).toBe(200);
  }
});

test("robots.txt and sitemap.xml are exported", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop");
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/courses/");
});

test("#3 the form error message passes contrast in light and dark", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  const { ERROR_CLASS } = await import("@/components/contact/messages");
  for (const dark of [false, true]) {
    await page.goto("/contact/");
    if (dark) await page.getByRole("button", { name: /switch to dark/i }).click();
    await page.evaluate((cls) => {
      const p = document.createElement("p");
      p.className = cls;
      p.id = "probe";
      p.textContent = "We could not send your message. Please try again, or email us directly.";
      document.querySelector("form")!.append(p);
    }, ERROR_CLASS);
    const res = await new AxeBuilder({ page }).include("#probe").withRules(["color-contrast"]).analyze();
    expect(res.violations, dark ? "dark" : "light").toEqual([]);
  }
});

test("#5 page intro and description come from content", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  const { site } = await import("@/content/site");
  await page.goto("/courses/");
  await expect(page.getByText(site.pages.courses.intro!)).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", site.pages.courses.description);
});

for (const route of routes) {
  test(`#6 ${route}: a long unbroken word in any text never causes sideways scroll`, async ({ page }, info) => {
    test.skip(info.project.name !== "mobile");
    await page.goto(route);
    await page.evaluate(() => {
      const word = "Unterwasserfotografiekursfortgeschrittenezertifizierung";
      document.querySelectorAll("header a, main p, main li, main td, main th, main label, footer p").forEach((el) => {
        if (el.children.length === 0) el.textContent = word;
      });
    });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
}
