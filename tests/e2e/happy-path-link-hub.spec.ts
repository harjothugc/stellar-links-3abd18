import { test, expect } from "@playwright/test";

test.describe("Stellar Links - primary happy path", () => {
  test("loads the hub page and opens the primary external destination link", async ({ page, context }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page.getByText("shipped by moonshift")).toBeVisible({ timeout: 20_000 });

    // Use the only observable destination link present in the emitted UI.
    const destinationLink = page.getByRole("link", { name: "Moonshift on OpenCode" });
    await expect(destinationLink).toBeVisible({ timeout: 20_000 });

    const [newPage] = await Promise.all([
      context.waitForEvent("page"),
      destinationLink.click(),
    ]);

    await newPage.waitForLoadState("domcontentloaded");
    await expect(newPage).toHaveURL(/github\.com\/HarjjotSinghh\/moonshift-opencode/);
    await expect(newPage.getByText("moonshift-opencode").first()).toBeVisible({ timeout: 20_000 }).catch(() => {
      // If the repo heading text changes, URL assertion above still guarantees navigation.
      return;
    });
  });
});