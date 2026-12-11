import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

const PORT = process.env.PORT || 5001
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173')
  .split(',').map((s) => s.trim()).filter(Boolean)

const app = express()
app.set('trust proxy', 1) // Render sits behind a proxy; needed for the real client IP
app.use(helmet())
app.use(cors({ origin: ALLOWED_ORIGINS }))
app.use(express.json({ limit: '20kb' }))

// ── Simple in-memory rate limit: RATE_LIMIT_MAX (default 5) messages per IP per 10 minutes ──
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX) || 5
const hits = new Map()
function rateLimit(req, res, next) {
  const now = Date.now()
  const windowMs = 10 * 60 * 1000
  const list = (hits.get(req.ip) || []).filter((t) => now - t < windowMs)
  if (list.length >= RATE_LIMIT_MAX) return res.status(429).json({ error: 'Too many messages. Please try again later or use WhatsApp.' })
  list.push(now)
  hits.set(req.ip, list)
  next()
}
setInterval(() => hits.clear(), 60 * 60 * 1000).unref()

const clean = (v, max) => String(v ?? '').trim().slice(0, max)
const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

function validate(body) {
  const lead = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120),
    business: clean(body.business, 60),
    message: clean(body.message, 2000),
  }
  if (lead.name.length < 2) return { error: 'Please enter your name.' }
  if (!/^[0-9+\s-]{8,20}$/.test(lead.phone)) return { error: 'Please enter a valid phone number.' }
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return { error: 'Please enter a valid email.' }
  if (!lead.business) return { error: 'Please choose your type of business.' }
  return { lead }
}

// ── Lead notifications ──────────────────────────────────────────
// Email via Resend's HTTP API (free: 100 emails/day). Render's free plan blocks SMTP ports,
// so an HTTP email API is used instead of Gmail SMTP.
async function emailLead(lead) {
  const rows = Object.entries(lead)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600">${k}</td><td style="padding:6px 12px">${escapeHtml(v || '-')}</td></tr>`)
    .join('')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || 'veenus web studio <onboarding@resend.dev>',
      to: [process.env.LEAD_TO_EMAIL],
      reply_to: lead.email || undefined,
      subject: `New website enquiry: ${lead.name} (${lead.business})`,
      html: `<h2>New enquiry from your website</h2><table>${rows}</table>`,
    }),
  })
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
}

// WhatsApp alert to your own number via CallMeBot (free, personal alerts only).
async function whatsappLead(lead) {
  const text = [
    '🆕 *New website enquiry*',
    `👤 ${lead.name}`,
    `📞 ${lead.phone}`,
    lead.email && `✉️ ${lead.email}`,
    `🏷️ ${lead.business}`,
    lead.message && `💬 ${lead.message.slice(0, 500)}`,
  ].filter(Boolean).join('\n')
  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('phone', process.env.CALLMEBOT_PHONE)
  url.searchParams.set('text', text)
  url.searchParams.set('apikey', process.env.CALLMEBOT_APIKEY)
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
  const body = await res.text()
  if (!res.ok || /error|invalid/i.test(body)) throw new Error(`CallMeBot ${res.status}: ${body.slice(0, 200)}`)
}

const channels = [
  { name: 'email', enabled: () => process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL, send: emailLead },
  { name: 'whatsapp', enabled: () => process.env.CALLMEBOT_PHONE && process.env.CALLMEBOT_APIKEY, send: whatsappLead },
]

// Sends to every configured channel at once. Succeeds if at least one channel worked
// (or none are configured yet, in which case the lead is only logged).
async function notifyLead(lead) {
  console.log('[lead]', lead)
  const active = channels.filter((c) => c.enabled())
  if (active.length === 0) return
  const results = await Promise.allSettled(active.map((c) => c.send(lead)))
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`[lead] ${active[i].name} failed:`, r.reason.message)
    else console.log(`[lead] ${active[i].name} sent`)
  })
  if (results.every((r) => r.status === 'rejected')) throw new Error('All notification channels failed')
}

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.post('/api/contact', rateLimit, async (req, res) => {
  // Honeypot field: real people never fill it in.
  if (req.body?.website) return res.json({ ok: true })
  const { lead, error } = validate(req.body || {})
  if (error) return res.status(400).json({ error })
  try {
    await notifyLead(lead)
    res.json({ ok: true })
  } catch (err) {
    console.error('[lead] not delivered', err.message)
    res.status(502).json({ error: 'Could not send your message right now.' })
  }
})

app.use((_req, res) => res.status(404).json({ error: 'Not found' }))

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`))
