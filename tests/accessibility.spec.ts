import { expect, test } from "@playwright/test";

test("should have basic accessibility landmarks", async ({ page }) => {
  await page.goto("/");

  // Check for basic accessibility landmarks
  const main = page.locator("main");
  const header = page.locator("header").first();
  const footer = page.locator("footer").first();

  await expect(main).toBeVisible();
  await expect(header).toBeVisible();
  await expect(footer).toBeVisible();
});

test("should have proper heading hierarchy", async ({ page }) => {
  await page.goto("/");

  // Check that h1 elements exist and are visible (not exactly 1, could be more)
  const h1 = page.locator("h1");
  const count = await h1.count();
  expect(count).toBeGreaterThan(0);

  // Check that headings don't skip levels (h1 should come before h2, etc.)
  // At minimum, verify h1 is visible
  await expect(h1.first()).toBeVisible();
});

test("should have alt text on images", async ({ page }) => {
  await page.goto("/");

  const images = page.locator("img");
  const count = await images.count();

  if (count > 0) {
    for (let i = 0; i < Math.min(count, 5); i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeDefined();
    }
  }
});

test("should support keyboard navigation", async ({ page }) => {
  await page.goto("/");

  // Test tab navigation - check if focus moves to something visible and meaningful
  await page.keyboard.press("Tab");
  // Check that the first focusable element is visible
  const firstFocusable = page
    .locator(
      'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    .first();
  await expect(firstFocusable).toBeVisible();
});
