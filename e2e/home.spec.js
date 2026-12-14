import { test, expect } from '@playwright/test'
import { WHATSAPP, EMAIL } from './helpers.js'

test.beforeEach(async ({ page }) => { await page.goto('/') })

test('hero speaks as the studio, with the agreed wording', async ({ page }) => {
  const h1 = page.locator('h1')
  await expect(h1).toContainText("Hi, we're veenus.")
  await expect(h1).toContainText('We build websites that bring you customers.')
  for (const t of ['Unlimited pages', 'Full SEO', 'Free maintenance & support']) await expect(page.getByText(t, { exact: true }).first()).toBeVisible()
  const body = await page.locator('body').innerText()
  expect(body).not.toMatch(/\bI'm\b|\b1 month\b|basic SEO|Venu\b(?! ?s)/i)
})

test('brand is lowercase veenus everywhere; logo goes home', async ({ page }) => {
  const logo = page.getByRole('link', { name: 'veenus web studio' }).first()
  await expect(logo).toContainText('veenus')
  await expect(logo).toContainText('web studio')
  for (const path of ['/', '/demo/clinic']) {
    await page.goto(path)
    const text = await page.locator('body').innerText()
    expect(text, 'old or capitalised brand on ' + path).not.toMatch(/Veenus|VEENUS|\bVenus\b|\bvenus\b/)
    await expect(page).toHaveTitle(/^veenus web studio/)
  }
})

test('menu links scroll to each section', async ({ page }) => {
  for (const [label, id] of [['Services', 'services'], ['Apps', 'apps'], ['Marketing', 'marketing'], ['Work', 'work'], ['Process', 'process'], ['Package', 'pricing'], ['FAQ', 'faq']]) {
    const toggle = page.getByRole('button', { name: 'Toggle menu' })
    if (await toggle.isVisible()) await toggle.click()
    await page.getByRole('banner').getByRole('link', { name: label, exact: true }).click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('phone/tablet menu opens and closes', async ({ page }) => {
  test.skip(!(await page.getByRole('button', { name: 'Toggle menu' }).isVisible()), 'full menu shown at this width')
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
    expect(decodeURIComponent(href)).toContain('Hi veenus web studio')
  }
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

test('digital marketing section lists all growth services and leads to contact', async ({ page }) => {
  const sec = page.locator('#marketing')
  await expect(sec.getByRole('heading', { level: 2 })).toHaveText('Digital marketing that grows your business')
  for (const t of ['Digital Marketing', 'SEO & Google Ranking', 'Google Business Profile', 'Google & Meta Ads', 'Logo & Branding', 'Custom Web Apps'])
    await expect(sec.getByRole('heading', { name: t, exact: true })).toBeAttached()
  await sec.getByRole('link', { name: 'Grow my business' }).click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('apps section shows larger projects and leads to contact', async ({ page }) => {
  const sec = page.locator('#apps')
  await expect(sec.getByRole('heading', { level: 2 })).toHaveText('Not just websites. Full web & mobile applications.')
  for (const t of ['E-commerce & Online Stores', 'Booking & Ordering Systems', 'Portals & Dashboards', 'Mobile Apps', 'Business Software', 'Integrations & APIs'])
    await expect(sec.getByRole('heading', { name: t, exact: true })).toBeAttached()
  await expect(page.locator('section').first()).toContainText('e-commerce, booking systems and mobile apps')
  await sec.getByRole('link', { name: 'Discuss your project' }).click()
  await expect(page.locator('#contact')).toBeInViewport()
})

test('menu links never leave #section in the address, so refresh starts at the top', async ({ page }) => {
  const toggle = page.getByRole('button', { name: 'Toggle menu' })
  if (await toggle.isVisible()) await toggle.click()
  await page.getByRole('banner').getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page.locator('#work')).toBeInViewport()
  expect(new URL(page.url()).hash).toBe('')
  await page.reload()
  await page.waitForTimeout(800)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('page stays still when nobody touches it', async ({ page }) => {
  await page.waitForTimeout(300)
  const start = await page.evaluate(() => window.scrollY)
  await page.waitForTimeout(3000)
  expect(await page.evaluate(() => window.scrollY)).toBe(start)
})

test('old links with #work still work once, then the address is cleaned so refresh starts at the top', async ({ page }) => {
  await page.goto('/#work')
  await expect(page.locator('#work')).toBeInViewport()
  await expect.poll(() => new URL(page.url()).hash).toBe('')
  await page.reload()
  await page.waitForTimeout(800)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('coming back from a demo opens the home page at the top', async ({ page }) => {
  await page.goto('/demo/real-estate')
  await expect.poll(async () => {
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }))
    return page.evaluate(() => window.scrollY)
  }).toBeGreaterThan(1000)
  await page.getByRole('link', { name: /veenus web studio/ }).first().click()
  await expect(page).toHaveURL(/\/$/)
  // at the top within a moment of navigating (no slow scroll-up animation)
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 1000 }).toBe(0)
  await expect(page.locator('h1')).toBeInViewport()
})

test('no prices anywhere on the home page (prices are discussed directly)', async ({ page }) => {
  const faq = page.locator('#faq button')
  for (let i = 0; i < await faq.count(); i++) {
    const b = faq.nth(i)
    if ((await b.getAttribute('aria-expanded')) !== 'true') await b.click() // open each answer in turn
    expect(await page.locator('main').innerText()).not.toMatch(/₹|\bRs\.?\s?\d|\bINR\b/)
  }
  await page.getByRole('button', { name: 'Do I need to buy a domain and hosting?' }).click()
  await expect(page.getByText('minimal charges')).toBeVisible()
})

test('email address is never shown, but every email button opens a pre-filled email', async ({ page }) => {
  await page.goto('/')
  const html = await page.content()
  expect(html).not.toContain(EMAIL) // not in text, links or attributes
  const buttons = page.locator('[data-email-link]')
  expect(await buttons.count()).toBeGreaterThanOrEqual(3) // floating, contact section, footer
  await expect(page.getByRole('link', { name: 'Email us' }).first()).toBeVisible() // floating button
  // clicking fills in the mailto link at that moment
  const floating = buttons.first()
  await floating.click()
  await expect(floating).toHaveAttribute('href', `mailto:${EMAIL}?subject=Website%20enquiry`)
})

test('footer links to LinkedIn in a new tab', async ({ page }) => {
  await page.goto('/')
  const link = page.locator('footer').getByRole('link', { name: 'LinkedIn' })
  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/venugopal-reddy-veenus')
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)
})

test('footer shows the studio is in Bengaluru', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('footer')).toContainText('Bengaluru, India')
})
