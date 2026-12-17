import { test, expect } from "../../fixtures/index.js";
import { buildUser } from "../../test-data/users.js";

test("login user with valid data", async ({ authPage, page }) => {
  await authPage.goto();
  await authPage.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);
  await expect(page).toHaveURL("/account");
});

test("login user with invalid data", async ({ authPage, page }) => {
  const { password } = buildUser();
  await authPage.goto();
  await authPage.login("user-2@example.com", password);
  await expect(page).toHaveURL("/auth/login");
});

test("login user with empty data", async ({ authPage }) => {
  await authPage.goto();
  await authPage.login("", "");
  await expect(authPage.page).toHaveURL("/auth/login");
});

const links = [
  { name: "register", locator: "registerLink", url: /auth\/register/ },
  {
    name: "forgot password",
    locator: "forgotPasswordLink",
    url: /auth\/forgot-password/,
  },
] as const;

for (const { name, locator, url } of links) {
  test(`login page: ${name} link opens the right page`, async ({
    authPage,
    page,
  }) => {
    await authPage.goto();
    await authPage[locator].click();

    await expect(page).toHaveURL(url);
  });
}

const MAX_FAILED_ATTEMPTS = 3;

test("account is locked after too many failed logins", async ({
  registerPage,
  authPage,
  page,
}) => {
  // eslint-disable-next-line  playwright/no-skipped-test -- skipped only on CI, see README
  test.skip(
    !!process.env.CI,
    "Cloudflare bot verification blocks the login page after registration on GitHub-hosted runners",
  );

  const user = buildUser();
  await registerPage.goto();
  await registerPage.fillForm(user);
  await registerPage.submit();
  await expect(page).toHaveURL(/auth\/login/);

  for (let attempt = 1; attempt <= MAX_FAILED_ATTEMPTS; attempt++) {
    await authPage.loginAndWaitForResponse(user.email, "Wrong-pass-1!");
  }

  await authPage.loginAndWaitForResponse(user.email, user.password);

  await expect(authPage.loginError).toContainText("Account locked");
  await expect(page).toHaveURL(/auth\/login/);
});
