import { test, expect } from "../../fixtures/index.js";
import { buildUser } from "../../test-data/users.js";

const invalidPasswords = [
  {
    password: "Ab1@xyz",
    rule: "shorter than 8 characters",
    message: "Password must be minimal 6 characters long.",
  },
  {
    password: "ab1@xyzq",
    rule: "no uppercase letter",
    message: "Password can not include invalid characters.",
  },
  {
    password: "AB1@XYZQ",
    rule: "no lowercase letter",
    message: "Password can not include invalid characters.",
  },
  {
    password: "Abc@xyzq",
    rule: "no number",
    message: "Password can not include invalid characters.",
  },
  {
    password: "Abc1xyzq",
    rule: "no special symbol",
    message: "Password can not include invalid characters.",
  },
];

for (const { password, rule, message } of invalidPasswords) {
  test(`registration rejects password: ${rule}`, async ({
    registerPage,
    page,
  }) => {
    await registerPage.goto();
    await registerPage.fillForm(buildUser({ password }));
    await registerPage.submit();

    await expect(registerPage.passwordError).toContainText(message);
    await expect(page).toHaveURL(/auth\/register/);
  });
}

test("fill form of registration", async ({ registerPage }) => {
  await registerPage.goto();
  const dataForm = buildUser();
  await registerPage.fillForm({ ...dataForm });
  await registerPage.submit();
  await expect(registerPage.page).toHaveURL("/auth/login");
});
