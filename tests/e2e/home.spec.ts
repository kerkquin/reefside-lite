import { expect, test } from "@playwright/test";
import { site } from "@/content/site";

test("home shows hero, CTA and featured content", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(site.hero.title);
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: site.hero.cta.label }).first()).toHaveAttribute("href", site.hero.cta.href);
  const courses = main.getByRole("region", { name: "Popular courses" });
  for (const c of site.courses.slice(0, 3)) await expect(courses.getByText(c.name, { exact: true })).toBeVisible();
  const sites = main.getByRole("region", { name: "Where we dive" });
  for (const s of site.diveSites.slice(0, 3)) await expect(sites.getByText(s.name, { exact: true })).toBeVisible();
});

test("home section headings line up on the left", async ({ page }) => {
  await page.goto("/");
  const a = await page.getByRole("heading", { name: "Popular courses" }).boundingBox();
  const b = await page.getByRole("heading", { name: "Why divers choose us" }).boundingBox();
  expect(Math.abs(a!.x - b!.x)).toBeLessThan(2);
});
