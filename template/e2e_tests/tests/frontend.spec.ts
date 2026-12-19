import { expect, test } from "@playwright/test";

test("Vue calls the API on the same origin", async ({ page }) => {
  // GIVEN the production Vue bundle served by the application
  await page.goto("/");
  // WHEN the user requests the server status
  await page.getByRole("button", { name: "Check connection" }).click();
  // THEN the live backend responds
  await expect(page.getByRole("status")).toHaveText("Connected");
});

test("the connection check recovers after going offline", async ({ page }) => {
  // GIVEN the loaded application without network access
  await page.goto("/");
  const check = page.getByRole("button", { name: "Check connection" });
  await expect(check).toBeVisible();
  await page.context().setOffline(true);

  // WHEN a check fails and the user tries again online
  await check.click();
  await expect(page.getByRole("status")).toHaveText("Unavailable");
  await page.context().setOffline(false);
  await check.click();

  // THEN the live response replaces the error
  await expect(page.getByRole("status")).toHaveText("Connected");
});
