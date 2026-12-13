import { test, expect } from '@playwright/test'
import { watchErrors } from './helpers.js'

const GA_ID = 'G-1Z0GDL94N1'
const GTAG = /googletagmanager\.com\/gtag\/js/

test('analytics is not loaded for automated browsers (tests never count as visitors)', async ({ page }) => {
  const hits = []
  page.on('request', (r) => { if (GTAG.test(r.url()) || /google-analytics\.com/.test(r.url())) hits.push(r.url()) })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  expect(hits).toEqual([])
  expect(await page.evaluate(() => typeof window.gtag)).toBe('undefined')
})

test('analytics loads the Google tag with our Measurement ID for real visitors', async ({ page }) => {
  const errors = watchErrors(page)
  // Pretend to be a real visitor, but answer Google's script locally so nothing is sent.
  await page.addInitScript(() => { window.__vwsForceAnalytics = true })
  const requested = []
  await page.route(GTAG, (route) => { requested.push(route.request().url()); route.fulfill({ contentType: 'text/javascript', body: '' }) })
  await page.goto('/')
  await expect.poll(() => requested.length).toBe(1)
  expect(requested[0]).toContain(`id=${GA_ID}`)
  const config = await page.evaluate(() => window.dataLayer.map((a) => Array.from(a)).find((a) => a[0] === 'config'))
  expect(config).toEqual(['config', 'G-1Z0GDL94N1'])
  // The demo pages load it too (one tag per full page load).
  await page.goto('/demo/clinic')
  await expect.poll(() => requested.length).toBe(2)
  expect(errors).toEqual([])
})
