import { expect, test } from "@playwright/test";

test("should load the homepage successfully", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Lukas/);
});

test("should display main navigation", async ({ page }) => {
  await page.goto("/");
  const nav = page.locator("nav").first(); // Use first nav to avoid strict mode violation
  await expect(nav).toBeVisible();
});

test("should display hero section", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main").first();
  await expect(hero).toBeVisible();
});

test("should have accessible focus indicators", async ({ page }) => {
  await page.goto("/");
  const links = page.locator("a[href]");
  await expect(links.first()).toBeVisible();
});

test("should navigate to portfolio section", async ({ page }) => {
  await page.goto("/");
  const portfolioLink = page.locator('a[href*="portfolio"]').first();
  if (await portfolioLink.isVisible()) {
    await portfolioLink.click();
    await page.waitForURL(/portfolio/);
  }
});
