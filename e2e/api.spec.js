// Backend checks. Local only (never posts enquiries to the live site).
import { test, expect } from '@playwright/test'
import { isLive } from './helpers.js'

test.skip(isLive, 'never post to the live API')
const API = 'http://localhost:5099'

test('API: health, validation, spam trap, success, 404', async ({ request }, info) => {
  test.skip(info.project.name !== 'chrome-desktop', 'run once')
  expect((await (await request.get(`${API}/api/health`)).json()).ok).toBe(true)

  const bad = await request.post(`${API}/api/contact`, { data: { name: 'A', phone: '123' } })
  expect(bad.status()).toBe(400)
  expect((await bad.json()).error).toMatch(/name/i)

  const noBiz = await request.post(`${API}/api/contact`, { data: { name: 'Test', phone: '+91 90000 00000' } })
  expect(noBiz.status()).toBe(400)

  const bot = await request.post(`${API}/api/contact`, { data: { website: 'http://spam', name: 'x' } })
  expect(bot.status()).toBe(200)

  const ok = await request.post(`${API}/api/contact`, { data: { name: 'API Test', phone: '+91 90000 00000', business: 'Other', message: '<script>x</script>' } })
  expect(ok.status()).toBe(200)

  const nf = await request.get(`${API}/api/nope`)
  expect(nf.status()).toBe(404)
})

test('API: rate limit blocks a flood from one visitor', async ({ request }, info) => {
  test.skip(info.project.name !== 'chrome-desktop', 'run once')
  // The test server allows 1000/10min; this just proves the limiter returns 429 once exceeded.
  const { spawn } = await import('node:child_process')
  const srv = spawn('node', ['server/src/index.js'], { env: { ...process.env, PORT: '5098', RATE_LIMIT_MAX: '2' }, stdio: 'ignore' })
  try {
    await new Promise((r) => setTimeout(r, 800))
    const lead = { name: 'Flood Test', phone: '+91 90000 00000', business: 'Other' }
    const codes = []
    for (let i = 0; i < 3; i++) codes.push((await request.post('http://localhost:5098/api/contact', { data: lead })).status())
    expect(codes).toEqual([200, 200, 429])
  } finally { srv.kill() }
})
