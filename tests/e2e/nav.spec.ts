import { expect, test } from "@playwright/test";
import { navItems } from "@/components/site/header";

test.describe("navigation", () => {
  test("desktop: every nav link opens a page with a heading", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop");
    for (const item of navItems) {
      await page.goto("/");
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    }
  });

  test("mobile: menu opens, navigates and closes", async ({ page }, info) => {
    test.skip(info.project.name !== "mobile");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("link", { name: "Courses", exact: true }).click();
    await expect(page).toHaveURL(/\/courses\/$/);
    await expect(dialog).toBeHidden();
  });

  test("theme toggle switches to dark and survives a reload", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /switch to dark/i }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test("header CTA is hidden on phones and shown on wider screens", async ({ page }, info) => {
  await page.goto("/");
  const cta = page.locator("header").getByRole("link", { name: "Book a dive" });
  if (info.project.name === "mobile") await expect(cta).toBeHidden();
  else await expect(cta).toBeVisible();
});
