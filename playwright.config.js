// End-to-end tests. `npm test` builds the site and runs it locally (API + preview server).
// `npm run test:live` checks the deployed site instead (no enquiries are sent: the form is mocked).
import { defineConfig, devices } from '@playwright/test'

const live = !!process.env.BASE_URL
const baseURL = process.env.BASE_URL || 'http://localhost:4173'

export default defineConfig({
  testDir: './e2e',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: live ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'e2e-report' }]],
  use: {
    baseURL,
    channel: 'chrome', // uses the Google Chrome installed on this Mac, no browser download
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chrome-desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'chrome-tablet', use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: 'chrome-mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    { name: 'chrome-small', use: { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true } },
  ],
  webServer: live ? undefined : [
    { command: 'PORT=5099 node server/src/index.js', url: 'http://localhost:5099/api/health', reuseExistingServer: false,
      env: { ALLOWED_ORIGINS: 'http://localhost:4173', RESEND_API_KEY: '', CALLMEBOT_APIKEY: '', RATE_LIMIT_MAX: '1000' } },
    { command: 'npm --prefix client run build && npm --prefix client run preview -- --port 4173 --strictPort',
      url: 'http://localhost:4173', reuseExistingServer: false, timeout: 120_000,
      env: { API_PROXY: 'http://localhost:5099' } },
  ],
})
