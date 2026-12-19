import { expect, test } from "@playwright/test";

test("Vue calls the API on the same origin", async ({ page }) => {
  // GIVEN the production Vue bundle served by the application
  await page.goto("/");
  // WHEN the user requests the server status
  await page.getByRole("button", { name: "Check connection" }).click();
  // THEN the live backend responds
  await expect(page.getByRole("status")).toHaveText("Connected");
});
