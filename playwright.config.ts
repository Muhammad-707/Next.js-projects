import { defineConfig, devices } from "@playwright/test";

// Конфигуратсияи Playwright.
// webServer худкор лоиҳаро build ва start мекунад, баъд тестҳо иҷро мешаванд.
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  timeout: 30_000,
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    // channel: "chrome" браузери системавии Chrome-ро истифода мебарад
    // (ба боркунии алоҳидаи браузер ниёз нест).
    { name: "chrome", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
  ],
  webServer: {
    command: "npm run build && npm start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
