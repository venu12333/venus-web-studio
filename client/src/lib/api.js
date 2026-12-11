// Local dev: empty -> Vite proxies /api to localhost:5001.
// Render: set VITE_API_URL to the backend URL, e.g. https://venu-portfolio-api.onrender.com
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export function wakeServer() {
  fetch(`${API_URL}/api/health`).catch(() => {})
}

export async function sendContact(data) {
  const controller = new AbortController()
  // A cold start on Render's free plan can take ~50s.
  const timer = setTimeout(() => controller.abort(), 70000)
  try {
    const res = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(body.error || 'Something went wrong. Please try WhatsApp instead.')
    return body
  } finally {
    clearTimeout(timer)
  }
}
