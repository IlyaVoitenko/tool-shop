import { test as base } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage.js";
import { AuthPage } from "../pages/AuthPage.js";

type Pages = {
  registerPage: RegisterPage;
  authPage: AuthPage;
};

export const test = base.extend<Pages>({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  authPage: async ({ page }, use) => {
    await use(new AuthPage(page));
  },
});

export { expect } from "@playwright/test";
