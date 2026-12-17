import { Page, Locator } from "@playwright/test";

export class AuthPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly btnSubmit: Locator;
  readonly registerLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly loginError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.getByTestId("email");
    this.password = page.getByTestId("password");
    this.btnSubmit = page.getByTestId("login-submit");
    this.registerLink = page.getByTestId("register-link");
    this.forgotPasswordLink = page.getByTestId("forgot-password-link");
    this.loginError = page.getByTestId("login-error");
  }

  async goto() {
    await this.page.goto("/auth/login");
  }
  async login(emailData: string, passwordData: string) {
    await this.email.fill(emailData);
    await this.password.fill(passwordData);
    await this.btnSubmit.click();
  }
  async loginAndWaitForResponse(email: string, password: string) {
    const responsePromise = this.page.waitForResponse(
      (res) =>
        res.url().includes("/users/login") && res.request().method() === "POST",
    );
    await this.login(email, password);

    return responsePromise;
  }
}
