import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173/AprenderMatematicas/';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: { baseURL: url, trace: 'on-first-retry' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'narrow',
      use: { ...devices['Desktop Chrome'], viewport: { width: 400, height: 800 } },
    },
  ],
  // Tests run against the production build, under the same base path as GitHub Pages.
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url,
    reuseExistingServer: false,
  },
});
