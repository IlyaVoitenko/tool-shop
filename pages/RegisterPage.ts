import { Page, Locator } from "@playwright/test";
import { RegisterUser } from "../test-data/users.js";

export class RegisterPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly birthDate: Locator;
  readonly country: Locator;
  readonly postalCode: Locator;
  readonly houseNumber: Locator;
  readonly street: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly phone: Locator;
  readonly email: Locator;
  readonly passwordContainer: Locator;
  readonly password: Locator;
  readonly btnShowPassword: Locator;
  readonly registerSubmitBtn: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName = page.getByTestId("first-name");
    this.lastName = page.getByTestId("last-name");
    this.birthDate = page.getByTestId("dob");
    this.country = page.getByTestId("country");
    this.postalCode = page.getByTestId("postal_code");
    this.houseNumber = page.getByTestId("house_number");
    this.street = page.getByTestId("street");
    this.city = page.getByTestId("city");
    this.state = page.getByTestId("state");
    this.phone = page.getByTestId("phone");
    this.email = page.getByTestId("email");
    this.password = page.getByTestId("password");
    this.passwordContainer = page
      .locator(".input-group")
      .filter({ has: this.password });
    this.btnShowPassword = this.passwordContainer.getByRole("button");
    this.registerSubmitBtn = page.getByTestId("register-submit");
    this.passwordError = page.getByTestId("password-error");
  }

  async goto() {
    await this.page.goto("/auth/register");
  }

  async fillForm(user: RegisterUser) {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.birthDate.fill(user.birthDate);
    await this.country.selectOption(user.country);
    await this.postalCode.fill(user.postalCode);
    await this.houseNumber.fill(user.houseNumber);
    await this.street.fill(user.street);
    await this.city.fill(user.city);
    await this.state.fill(user.state);
    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
  }

  async submit() {
    await this.registerSubmitBtn.click();
  }
}
