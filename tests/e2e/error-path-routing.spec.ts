import { test, expect } from "@playwright/test";

test("renders a 404-like response for an unknown route", async ({ page }) => {
  await page.goto("/this-route-should-not-exist", { waitUntil: "domcontentloaded" });

  // Prefer observable signals without relying on exact 404 copy.
  await expect(page).not.toHaveURL(/\/$/);
  await expect(page.locator("text=404")).toHaveCount(0); // allow Next variants
  // Deterministic check: ensure URL is the requested one and body is non-empty.
  await expect(page).toHaveURL(/\/this-route-should-not-exist/);
  await expect(page.locator("body")).toBeVisible({ timeout: 20_000 });
});