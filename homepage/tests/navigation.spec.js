import { expect, test } from "@playwright/test";

test("the landing page opens each workbook on its own route", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Learning resources" })).toBeVisible();

  await page.getByRole("link", { name: /^Computer Hardware/ }).click();
  await expect(page).toHaveURL(/\/hardware\/$/);
  await expect(page.getByText("Von Neumann Architektur", { exact: true })).toBeVisible();
  const handout = await page.getByRole("link", { name: "Version", exact: true }).first().getAttribute("href");
  const pdf = await page.request.get(new URL(handout, page.url()).href);
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  await page.getByRole("link", { name: "CPU", exact: true }).first().click();
  await expect(page).toHaveURL(/\/hardware\/cpu\.html$/);

  await page.goto("/");
  await page.getByRole("link", { name: /^Robot Farmer/ }).click();
  await expect(page).toHaveURL(/\/cs_farmer\/$/);
  await expect(page).toHaveTitle("Robot Farmer");
  await page.getByRole("link", { name: /Robot Farmer/ }).click();
  await expect(page).toHaveURL(/\/cs_farmer\/$/);

  await page.goto("/");
  await page.getByRole("link", { name: /^Linux Terminal/ }).click();
  await expect(page).toHaveURL(/\/terminal\/$/);
  await expect(page.getByRole("status")).toHaveText("Linux ready", { timeout: 20_000 });
});
