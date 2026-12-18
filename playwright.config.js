// Smoke tests run against the static export in out/ (npm run build first).
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.js', // tests/api.test.mjs is run by Node (npm run test:api)
  timeout: 30000,
  use: { baseURL: 'http://127.0.0.1:4173' },
  webServer: { command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory out', stdout: 'ignore', stderr: 'ignore', url: 'http://127.0.0.1:4173/', reuseExistingServer: true },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true } },
  ],
});
