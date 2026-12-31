import { defineConfig } from '@playwright/test';

// Tests the finished build in installed Chrome, on a port separate from `pnpm dev`.
const url = 'http://localhost:4331';

export default defineConfig({
  testDir: 'tests',
  forbidOnly: true,
  reporter: 'list',
  use: { baseURL: url, channel: 'chrome' },
  projects: [
    { name: 'phone', use: { viewport: { width: 375, height: 812 }, isMobile: true } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: { command: 'pnpm build && pnpm astro preview --port 4331 --ignore-lock', url },
});
