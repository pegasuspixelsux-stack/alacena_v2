import { expect, test } from "@playwright/test";
import { collectErrors } from "./console";

test("la portada carga en móvil sin errores de consola", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Alacena" })).toBeAttached();
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeVisible();
  // Best effort: Playwright can miss "idle" when a navigation drops an in-flight prefetch.
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
  expect(errors).toEqual([]);
});
