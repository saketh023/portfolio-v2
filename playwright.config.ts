import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4323';
export default defineConfig({
  testDir: './tests',
  workers: 3,
  use: { baseURL },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4323',
    url: baseURL,
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
