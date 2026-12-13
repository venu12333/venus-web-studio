// Google Analytics (GA4). Off until site.gaId is set.
// Not loaded for automated browsers (our Playwright tests, incl. the live run) or
// local previews, so only real visitors are counted.
// Tests can force it on with window.__vwsForceAnalytics = true.
let ready = false

function allowed() {
  if (window.__vwsForceAnalytics) return true
  if (navigator.webdriver) return false
  return !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)
}

export function initAnalytics(id) {
  if (ready || !id || !allowed()) return
  ready = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  // Page views (first load and every route change) are sent by GA itself:
  // enhanced measurement's "browser history events" is on for this stream.
  window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}
