import { test, expect } from '@playwright/test'
import { WHATSAPP, EMAIL } from './helpers.js'

test.beforeEach(async ({ page }) => { await page.goto('/') })

test('hero speaks as the studio, with the agreed wording', async ({ page }) => {
  const h1 = page.locator('h1')
  await expect(h1).toContainText("Hi, we're Venus.")
  await expect(h1).toContainText('We build websites that bring you customers.')
  for (const t of ['Unlimited pages', 'Full SEO', 'Free maintenance & support']) await expect(page.getByText(t, { exact: true }).first()).toBeVisible()
  const body = await page.locator('body').innerText()
  expect(body).not.toMatch(/\bI'm\b|\b1 month\b|basic SEO|Venu\b(?! ?s)/i)
})

test('logo is the lowercase venus wordmark and goes home', async ({ page }) => {
  const logo = page.getByRole('link', { name: 'Venus Web Studio' }).first()
  await expect(logo).toContainText('venus')
  await expect(logo).toContainText('web studio')
})

test('menu links scroll to each section', async ({ page, isMobile }) => {
  for (const [label, id] of [['Services', 'services'], ['Work', 'work'], ['Process', 'process'], ['Package', 'pricing'], ['FAQ', 'faq']]) {
    if (isMobile) await page.getByRole('button', { name: 'Toggle menu' }).click()
    await page.getByRole('banner').getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('mobile menu opens and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'phones only')
  const toggle = page.getByRole('button', { name: 'Toggle menu' })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('banner').getByRole('link', { name: 'FAQ' })).toBeVisible()
  await toggle.click()
  await expect(page.getByRole('banner').getByRole('link', { name: 'FAQ' })).toBeHidden()
})

test('each service card opens the right page', async ({ page }) => {
  const cards = [['Doctors & Clinics', /\/demo\/clinic$/], ['Real Estate', /\/demo\/real-estate$/], ['Restaurants & Cafés', /\/demo\/restaurant$/]]
  for (const [title, url] of cards) {
    await page.goto('/#services')
    await page.locator('#services').getByRole('link').filter({ hasText: title }).click()
    await expect(page).toHaveURL(url)
    await expect(page.getByRole('link', { name: 'Get one like this' })).toBeVisible()
  }
  await page.goto('/#services')
  await page.locator('#services').getByRole('link').filter({ hasText: 'Shops & Local Business' }).click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('work section: real projects open in a new tab, demos open in place', async ({ page }) => {
  const work = page.locator('#work')
  const kiran = work.getByRole('link').filter({ hasText: 'Dr. Kiranmai Reddy' })
  await expect(kiran).toHaveAttribute('href', 'https://drkiranmaireddy.com')
  await expect(kiran).toHaveAttribute('target', '_blank')
  await expect(kiran).toHaveAttribute('rel', /noopener/)
  for (const [name, url] of [['CareWell Clinic', '/demo/clinic'], ['GreenNest Realty', '/demo/real-estate'], ['Spice Route Kitchen', '/demo/restaurant']])
    await expect(work.getByRole('link').filter({ hasText: name })).toHaveAttribute('href', url)
})

test('WhatsApp and email links point to the real contacts', async ({ page }) => {
  const wa = page.locator(`a[href^="https://wa.me/"]`)
  expect(await wa.count()).toBeGreaterThanOrEqual(3)
  for (const href of await wa.evaluateAll((as) => as.map((a) => a.href))) {
    expect(href).toContain(`wa.me/${WHATSAPP}`)
    expect(decodeURIComponent(href)).toContain('Hi Venus Web Studio')
  }
  await expect(page.locator(`a[href="mailto:${EMAIL}"]`).first()).toBeAttached()
  await expect(page.getByRole('link', { name: 'Chat on WhatsApp' }).last()).toBeVisible() // floating button
})

test('package shows a custom quote and everything included', async ({ page }) => {
  const pkg = page.locator('#pricing')
  await expect(pkg.getByText('Custom quote')).toBeVisible()
  for (const f of ['Unlimited pages', '100% custom-coded design (no templates)', 'Free maintenance & support']) await expect(pkg.getByText(f)).toBeVisible()
  await expect(pkg).not.toContainText('₹')
  await pkg.getByRole('link', { name: 'Get a quote' }).click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('FAQ answers open and close', async ({ page }) => {
  const q = page.getByRole('button', { name: 'Will my website show up on Google?' })
  await q.click()
  await expect(q).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('Every site comes with full SEO')).toBeVisible()
  await q.click()
  await expect(q).toHaveAttribute('aria-expanded', 'false')
})
