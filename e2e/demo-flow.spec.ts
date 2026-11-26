import { test, expect } from "@playwright/test";

/**
 * Demo akışı e2e iskeleti. e2e-tester / e2e-smoke skill'i SPEC.md'deki
 * gerçek demo akışına göre adımları genişletir.
 */
test("ana sayfa açılıyor", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
});
