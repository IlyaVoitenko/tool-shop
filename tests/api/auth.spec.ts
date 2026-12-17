import { test, expect } from "@playwright/test";
import { buildUser, userLoginData } from "../../test-data/users.js";
import { loginUserSchema } from "../../api/schemas/auth.schema.js";
import { errorResponseSchema } from "../../api/schemas/common.schema.js";

test("login returns an access token for valid credentials", async ({
  request,
}) => {
  const response = await request.post("/users/login", { data: userLoginData });
  expect(response.status()).toBe(200);

  const body = loginUserSchema.parse(await response.json());
  expect(body).toEqual({
    access_token: expect.any(String),
    token_type: "bearer",
    expires_in: 300,
  });
});

test("login is rejected with wrong password", async ({ request }) => {
  const { email } = buildUser();
  const response = await request.post("/users/login", {
    data: { email, password: "Wrong-pass-1!" },
  });

  expect(response.status()).toBe(401);

  const body = errorResponseSchema.parse(await response.json());
  expect(body.error).toBe("Unauthorized");
});
