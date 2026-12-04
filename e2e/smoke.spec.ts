import { expect, test } from "@playwright/test";
import { SCENARIOS } from "../demo/scenarios";

for (const scenario of SCENARIOS) {
  test(`renders ${scenario.id}`, async ({ page }) => {
    await page.goto(`./?scenario=${scenario.id}&controls=0`);
    await expect(page.locator(".ps-header .ps-title")).toBeVisible();
    await expect(page.locator(".ps-comment")).toHaveCount(1);
    await expect(page.locator(".ps-checks")).toBeVisible();
    await expect(page.getByRole("status")).toHaveCount(0);
  });
}

test("theme chooser only updates the demo card", async ({ page }) => {
  await page.goto("./?scenario=actions-running&theme=light");
  const pageBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.locator("select[data-theme]").selectOption("dark");
  await expect(page.locator(".scene-card")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".ps-root")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBeUndefined();
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(pageBg);
});
