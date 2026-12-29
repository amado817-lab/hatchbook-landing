import { defineConfig } from '@playwright/test';
/** Build first: `npm run build`. Set CHROMIUM_PATH to use a Chromium that is already installed. */
export default defineConfig({
  testDir: 'tests', fullyParallel: true, reporter: 'list',
  use: { baseURL: 'http://localhost:4180', launchOptions: { executablePath: process.env.CHROMIUM_PATH } },
  webServer: { command: 'wrangler d1 execute CLICKS --local --file worker/clicks.sql && wrangler dev --port 4180', url: 'http://localhost:4180', reuseExistingServer: true },
});
