import { defineConfig } from '@playwright/test';
/** Build first: `npm run build`. Set CHROMIUM_PATH to use a Chromium that is already installed. */
export default defineConfig({
  testDir: 'tests', fullyParallel: true, reporter: 'list',
  use: { baseURL: 'http://localhost:4180', launchOptions: { executablePath: process.env.CHROMIUM_PATH } },
  webServer: { command: 'node tests/serve.mjs', url: 'http://localhost:4180', reuseExistingServer: true },
});
