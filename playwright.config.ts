import { defineConfig, devices } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(import.meta.dirname, ".env") });

for (const name of ["USER_EMAIL", "USER_PASSWORD"]) {
  if (!process.env[name]) {
    throw new Error(`Missing environment variable: ${name}`);
  }
}

const UI_BASE_URL =
  process.env.UI_BASE_URL ?? "https://practicesoftwaretesting.com";
const API_BASE_URL =
  process.env.API_BASE_URL ?? "https://api.practicesoftwaretesting.com";

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  timeout: 30_000,
  expect: { timeout: 5_000 },
  use: {
    testIdAttribute: "data-test",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "api",
      testDir: "./tests/api",
      use: { baseURL: API_BASE_URL },
    },
    {
      name: "ui",
      testDir: "./tests/ui",
      use: { ...devices["Desktop Chrome"], baseURL: UI_BASE_URL },
    },
  ],
});
