import { Page, Locator } from "@playwright/test";

export class AuthPage {
  readonly page: Page;
  readonly email: Locator;
  readonly password: Locator;
  readonly btnSubmit: Locator;
  readonly registerLink: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.email = page.locator("#email");
    this.password = page.locator("#password");
    this.btnSubmit = page.locator(".btnSubmit");
    this.registerLink = page.locator('[data-test="register-link"]');
    this.forgotPasswordLink = page.locator(
      '[data-test="forgot-password-link"]',
    );
  }

  async goToLoginPage() {
    await this.page.goto("/auth/login");
  }
  async loginIn(emailData: string, passwordData: string) {
    await this.page.goto("/auth/login");
    await this.email.fill(emailData);
    await this.password.fill(passwordData);
    await this.btnSubmit.click();
  }
}
