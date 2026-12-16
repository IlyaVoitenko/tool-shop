import { test, expect } from "../../fixtures/index.js";
import { buildUser } from "../../test-data/users.js";
//https://practicesoftwaretesting.com/auth/login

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
  test.slow();
  const user = buildUser();
  await registerPage.goto();
  await registerPage.fillForm(user);
  await registerPage.submit();
  await expect(page).toHaveURL(/auth\/login/);

  for (let attempt = 1; attempt <= MAX_FAILED_ATTEMPTS; attempt++) {
    await authPage.login(user.email, "Wrong-pass-1!");
    await expect(authPage.loginError).toBeVisible();
  }
  await expect(authPage.loginError).toContainText("Invalid email or password");
  await authPage.login(user.email, user.password);
  await expect(authPage.loginError).toContainText(
    "Account locked, too many failed attempts. Please contact the administrator.",
  );
  await expect(page).toHaveURL(/auth\/login/);
});
