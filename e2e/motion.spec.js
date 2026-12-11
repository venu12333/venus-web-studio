import { test, expect } from '@playwright/test'

test('work filter tabs show the right projects', async ({ page }) => {
  await page.goto('/#work')
  const work = page.locator('#work')
  const cards = work.locator('a.group')
  const expected = { 'All': 8, 'Client work': 1, 'Education': 1, 'Web apps': 3, 'Live demos': 3 }
  for (const [tab, n] of Object.entries(expected)) {
    await work.getByRole('tab', { name: tab }).click()
    await expect(work.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true')
    await expect(cards).toHaveCount(n)
  }
  await work.getByRole('tab', { name: 'Web apps' }).click()
  const tv = cards.filter({ hasText: 'TrustVault' })
  await expect(tv).toHaveAttribute('href', 'https://trustvault-dnnk.onrender.com')
  await expect(tv).toHaveAttribute('target', '_blank')
  await expect(tv.locator('img')).toHaveJSProperty('complete', true)
  await work.getByRole('tab', { name: 'Education' }).click()
  const mq = cards.filter({ hasText: '11+ MathsQuest' })
  await expect(mq).toHaveAttribute('href', 'https://11plusmathsquest.com')
  await expect(mq).toHaveAttribute('target', '_blank')
  await work.getByRole('tab', { name: 'Web apps' }).click()
  await work.getByRole('tab', { name: 'All' }).click()
  await expect(cards.last()).toContainText('Market Anna') // Market Anna is the last project
  await expect(cards.last()).toHaveAttribute('href', 'https://marketanna.in')
  await work.getByRole('tab', { name: 'Web apps' }).click()
  const alana = cards.filter({ hasText: 'Alanaati Ragam' })
  await expect(alana).toHaveAttribute('href', 'https://alanaatiragam.com')
  await expect(alana).toHaveAttribute('target', '_blank')
})

test('logo shows the linked-ee mark and lowercase wordmark', async ({ page, request }) => {
  await page.goto('/')
  const logo = page.getByRole('banner').getByRole('link', { name: 'veenus web studio' })
  await expect(logo.locator('svg')).toBeVisible()
  await expect(logo).toHaveText(/^veenus\s*web studio$/)
  const fav = await (await request.get('/favicon.svg')).text()
  expect(fav).toContain('A10 10 0 1 0') // the interlocked "ee" mark
})

test('every animated section ends up visible after scrolling', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)) }
  })
  await page.waitForTimeout(1200)
  expect(await page.locator('.reveal-hidden').count(), 'sections still hidden').toBe(0)
})

test('moving industry strip runs without causing sideways scroll', async ({ page }) => {
  await page.goto('/')
  const strip = page.locator('.marquee')
  await expect(strip).toContainText('Doctors & Clinics')
  const anim = await strip.locator('.animate-marquee').evaluate((el) => getComputedStyle(el).animationName)
  expect(anim).toBe('marquee')
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
  expect(sw).toBeLessThanOrEqual(cw)
})

test.describe('visitors who turn off animations', () => {
  test.use({ reducedMotion: 'reduce' })
  test('get a still page with everything visible straight away', async ({ page }) => {
    await page.goto('/')
    expect(await page.locator('.reveal-hidden').count()).toBe(0)
    const anim = await page.locator('.animate-marquee').evaluate((el) => getComputedStyle(el).animationName)
    expect(anim).toBe('none')
    await page.locator('#faq').scrollIntoViewIfNeeded()
    await expect(page.getByRole('heading', { name: 'Questions people ask' })).toBeVisible()
  })
})

test('hero lines enter one after another (staggered)', async ({ page }) => {
  await page.goto('/')
  const delays = await page.locator('.animate-rise').evaluateAll((els) => els.map((e) => getComputedStyle(e).animationDelay))
  expect(delays).toEqual(['0s', '0.12s', '0.24s', '0.36s', '0.48s'])
  await expect(page.locator('h1')).toHaveCSS('opacity', '1', { timeout: 5000 })
})

test('ticker strip sits directly under the menu bar, above the hero', async ({ page }) => {
  await page.goto('/')
  const nav = await page.getByRole('banner').boundingBox()
  const strip = await page.locator('.marquee').boundingBox()
  const hero = await page.locator('h1').boundingBox()
  expect(Math.abs(strip.y - (nav.y + nav.height))).toBeLessThanOrEqual(1)
  expect(strip.y + strip.height).toBeLessThanOrEqual(hero.y)
  await expect(page.locator('.marquee')).toBeInViewport()
})
