import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/auth/register");
  await page.locator('[data-test="first-name"]').click();
  await page.locator('[data-test="first-name"]').fill("test");
  await page.locator('[data-test="last-name"]').click();
  await page.locator('[data-test="last-name"]').fill("testLastnamr");
  await page.locator('[data-test="dob"]').click();
  await page.locator('[data-test="dob"]').fill("1994-12-23");
  await page.locator('[data-test="street"]').click();
  await page.locator('[data-test="street"]').fill("test street");
  await page.locator('[data-test="postal_code"]').click();
  await page.locator('[data-test="postal_code"]').fill("77077");
  await page.locator('[data-test="city"]').click();
  await page.locator('[data-test="city"]').fill("houston");
  await page.locator('[data-test="state"]').click();
  await page.locator('[data-test="state"]').fill("texas");
  await page.locator('[data-test="country"]').selectOption("US");
  await page.locator('[data-test="phone"]').click();
  await page.locator('[data-test="phone"]').fill("1234567854");
  await page.locator('[data-test="email"]').click();
  await page.locator('[data-test="email"]').fill("test@gmail.com");
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill("!QAZ2wsx@@2");
  await page.locator('[data-test="register-submit"]').click();
});
