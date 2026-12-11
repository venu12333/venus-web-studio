import { test, expect } from '@playwright/test'
import { mockContactIfLive } from './helpers.js'

async function fill(page) {
  const form = page.locator('#contact form')
  await form.getByLabel('Your name *').fill('Playwright Test')
  await form.getByLabel('Phone / WhatsApp *').fill('+91 90000 00000')
  await form.getByLabel('Type of business *').selectOption('Other')
  await form.getByLabel('Tell us about your website').fill('Automated test, please ignore.')
  return form
}

test('empty form is blocked by the browser and never calls the API', async ({ page }) => {
  let called = false
  await page.route('**/api/contact', (r) => { called = true; r.abort() })
  await page.goto('/#contact')
  await page.locator('#contact form').getByRole('button', { name: 'Send message' }).click()
  await expect(page.locator('#contact form').getByLabel('Your name *')).toHaveJSProperty('validity.valid', false)
  expect(called).toBe(false)
})

test('a valid enquiry shows the thank-you message', async ({ page }) => {
  await mockContactIfLive(page)
  await page.goto('/#contact')
  const form = await fill(page)
  await form.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Thanks! We got your message.')).toBeVisible({ timeout: 70_000 })
  await page.getByRole('button', { name: 'Send another message' }).click()
  await expect(page.locator('#contact form').getByLabel('Your name *')).toHaveValue('')
})

test('if sending fails, the visitor is offered WhatsApp instead', async ({ page }) => {
  await mockContactIfLive(page, 502)
  if (!process.env.BASE_URL) await page.route('**/api/contact', (r) => r.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"Could not send your message right now."}' }))
  await page.goto('/#contact')
  const form = await fill(page)
  await form.getByRole('button', { name: 'Send message' }).click()
  await expect(form.getByText('Could not send your message right now.')).toBeVisible()
  await expect(form.getByRole('link', { name: 'Open WhatsApp' })).toHaveAttribute('href', /wa\.me\/919966479469/)
})

test('spam trap field is invisible to people', async ({ page }) => {
  await page.goto('/#contact')
  await expect(page.locator('#contact input[name="website"]')).toBeHidden()
})
