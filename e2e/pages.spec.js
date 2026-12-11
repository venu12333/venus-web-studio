import { test, expect } from '@playwright/test'
import { routes, watchErrors, expectNoHorizontalScroll, expectImagesLoaded } from './helpers.js'

for (const path of routes) {
  test(`${path} loads cleanly: no errors, no sideways scroll, no broken images`, async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto(path)
    await expect(page).toHaveTitle(/veenus web studio/)
    await expect(page.locator('h1')).toBeVisible()
    await expectNoHorizontalScroll(page)
    await expectImagesLoaded(page)
    await expectNoHorizontalScroll(page)
    expect(errors).toEqual([])
  })
}

test('unknown page shows a 404 with a way home', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')
  await expect(page.getByText('Page not found')).toBeVisible()
  await page.getByRole('link', { name: 'Back to home' }).click()
  await expect(page).toHaveURL(/\/$/)
})

test('share preview tags, image and favicon are in place', async ({ page, request }) => {
  await page.goto('/')
  const og = await page.locator('meta[property="og:image"]').getAttribute('content')
  expect(og).toMatch(/^https:\/\/.+\/og-image\.jpg$/)
  for (const asset of ['/og-image.jpg', '/favicon.svg', '/hero.jpg', '/hero-mobile.jpg', '/work/drkiranmaireddy.jpg', '/work/trustvault.jpg', '/work/alanaatiragam.jpg', '/work/11plusmathsquest.jpg', '/work/marketanna.jpg']) {
    const r = await request.get(asset)
    expect(r.status(), asset).toBe(200)
  }
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /veenus web studio/)
})

test('every live project in Work opens with a valid certificate', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'chrome-desktop', 'run once')
  await page.goto('/')
  const urls = await page.locator('#work a[target="_blank"]').evaluateAll((as) => as.map((a) => a.href))
  expect(urls.length).toBeGreaterThanOrEqual(4)
  for (const url of urls) {
    // request.get fails on an expired/invalid certificate, so this catches SSL problems too
    const r = await request.get(url, { timeout: 60_000, maxRedirects: 5 })
    expect(r.status(), url).toBeLessThan(400)
  }
})
