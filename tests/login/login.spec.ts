import { test, expect } from "@playwright/test";
import { LoginPage } from "../../lib/pages/login.page";
import { registerUser } from "../../lib/datafactory/register";

// test("login without page object", async ({ page, context }) => {
//   const email = "customer@practicesoftwaretesting.com";
//   const password = "welcome01";
//   const customer01AuthFile = ".auth/customer01.json";

//   const loginPage = new LoginPage(page);

//   await loginPage.navigate();
//   await loginPage.login(email, password);

//   await expect(page.getByTestId("nav-menu")).toContainText("Jane Doe");
//   await context.storageState({ path: customer01AuthFile });
// });

test("Login with newly created user", async ({ page, context }) => {
  const email = `test${Date.now()}@test.com`;
  const password = "ThisisWAR23456@";
  await registerUser(email, password);
  const loginPage = new LoginPage(page);
  await loginPage.navigate();

  await loginPage.login(email, password);

  await expect(page.getByTestId("nav-menu")).toContainText("test testLastname");
});
