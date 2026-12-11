import { expect } from '@playwright/test'

export const isLive = !!process.env.BASE_URL
export const routes = ['/', '/demo/clinic', '/demo/real-estate', '/demo/restaurant']
export const WHATSAPP = '919966479469'
export const EMAIL = 'bukkavenugopalreddy306@gmail.com'

// Collects uncaught page errors and same-origin console errors for the whole test.
export function watchErrors(page) {
  const errors = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() !== 'error') return
    const url = m.location()?.url || ''
    const origin = new URL(page.url() || 'http://x').origin
    if (url && !url.startsWith(origin)) return // third-party iframes (Google Maps) are not ours
    errors.push(`console: ${m.text()}`)
  })
  page.on('response', (r) => {
    const u = new URL(r.url())
    if (u.origin === new URL(page.url() || 'http://x').origin && r.status() >= 400 && !u.pathname.startsWith('/api/'))
      errors.push(`HTTP ${r.status()} ${u.pathname}`)
  })
  return errors
}

export async function expectNoHorizontalScroll(page) {
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
  expect(sw, `page is ${sw}px wide in a ${cw}px viewport`).toBeLessThanOrEqual(cw)
}

// Brings every visible image into view (so lazy ones load), waits for it, then checks none are broken.
export async function expectImagesLoaded(page) {
  const broken = await page.evaluate(async () => {
    const imgs = [...document.images].filter((i) => i.getClientRects().length)
    for (const img of imgs) {
      img.scrollIntoView({ block: 'center' })
      if (!img.complete || !img.naturalWidth) await new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); setTimeout(r, 10000) })
    }
    window.scrollTo(0, 0)
    return imgs.filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src)
  })
  expect(broken, 'broken images').toEqual([])
}

// Never send a real enquiry when testing the live site.
export async function mockContactIfLive(page, status = 200) {
  if (!isLive && status === 200) return
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(status === 200 ? { ok: true } : { error: 'Could not send your message right now.' }) }))
}
