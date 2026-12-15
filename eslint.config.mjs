import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";

export default tseslint.config(
  { ignores: ["node_modules", "playwright-report", "test-results"] },
  {
    files: ["**/*.ts"],
    extends: [
      tseslint.configs.recommended,
      playwright.configs["flat/recommended"],
    ],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "no-console": "warn",
    },
  },
);
