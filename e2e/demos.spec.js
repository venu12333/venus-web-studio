import { test, expect } from '@playwright/test'

test('every demo has the demo bar with a way back and a call to action', async ({ page }) => {
  for (const path of ['/demo/clinic', '/demo/real-estate', '/demo/restaurant']) {
    await page.goto(path)
    await expect(page.getByRole('link', { name: 'Get one like this' })).toBeVisible()
    await page.getByRole('link', { name: /veenus web studio/ }).first().click()
    await expect(page).toHaveURL(/\/$/)
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  }
})

test('clinic: appointment form validates and confirms', async ({ page }) => {
  await page.goto('/demo/clinic')
  const book = page.locator('#c-book')
  await book.getByRole('button', { name: 'Request appointment' }).click()
  await expect(book.getByText('Appointment requested!')).toBeHidden() // blocked: required fields empty
  await book.getByLabel('Patient name').fill('Test Patient')
  await book.getByLabel('Phone').fill('+91 90000 00000')
  await book.getByLabel('Department').selectOption('Paediatrics')
  await book.getByLabel('Preferred date').fill('2030-01-15')
  await book.getByRole('button', { name: 'Request appointment' }).click()
  await expect(book.getByText('Appointment requested!')).toBeVisible()
  await expect(book.getByText('nothing was actually sent')).toBeVisible()
})

test('real estate: filters, empty state and site-visit popup', async ({ page }) => {
  await page.goto('/demo/real-estate')
  const count = page.getByText(/\d+ propert(y|ies) found/)
  await expect(count).toHaveText('8 properties found')
  const list = page.locator('#r-listings')
  await list.getByRole('button', { name: 'Villa', exact: true }).click()
  await expect(count).toHaveText('3 properties found')
  await list.getByRole('button', { name: 'Plot', exact: true }).click()
  await expect(count).toHaveText('1 property found')
  await page.getByRole('combobox', { name: 'Budget', exact: true }).first().selectOption({ label: 'Above ₹3 Cr' })
  await expect(page.getByText('No properties match these filters.')).toBeVisible()
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(count).toHaveText('8 properties found')
  await page.getByRole('combobox', { name: 'Location', exact: true }).selectOption('Kokapet')
  await expect(count).toHaveText('2 properties found')

  await list.getByRole('button', { name: 'Book a site visit' }).first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
})

test('restaurant: menu tabs, cart maths and WhatsApp order text', async ({ page }) => {
  await page.goto('/demo/restaurant')
  const menu = page.locator('#m-menu')
  await menu.getByRole('button', { name: 'Biryani', exact: true }).click()
  await expect(menu.getByText('Mutton Dum Biryani')).toBeVisible()
  const row = (name) => menu.locator('div.rounded-2xl').filter({ hasText: name })
  await row('Hyderabadi Chicken Dum Biryani').getByRole('button', { name: 'Add' }).click()
  await row('Hyderabadi Chicken Dum Biryani').getByRole('button', { name: 'Add one' }).click()
  await menu.getByRole('button', { name: 'Desserts', exact: true }).click()
  await row('Double Ka Meetha').getByRole('button', { name: 'Add' }).click()
  const order = page.getByRole('link', { name: 'Order on WhatsApp' })
  await expect(page.getByText('3 items')).toBeVisible()
  await expect(page.getByText('₹900', { exact: true })).toBeVisible() // 2×360 + 180
  const text = decodeURIComponent(await order.getAttribute('href'))
  expect(text).toContain('2 × Hyderabadi Chicken Dum Biryani (₹720)')
  expect(text).toContain('Total: ₹900')
  await row('Double Ka Meetha').getByRole('button', { name: 'Remove one' }).click()
  await expect(page.getByText('2 items')).toBeVisible()
})

test('restaurant: table reservation confirms', async ({ page }) => {
  await page.goto('/demo/restaurant')
  const r = page.locator('#m-reserve')
  await r.getByLabel('Name').fill('Test Guest')
  await r.getByLabel('Phone').fill('+91 90000 00000')
  await r.getByLabel('Date').fill('2030-01-15')
  await r.getByLabel('Guests').selectOption('4')
  await r.getByRole('button', { name: 'Reserve table' }).click()
  await expect(r.getByText('Table reserved!')).toBeVisible()
})
