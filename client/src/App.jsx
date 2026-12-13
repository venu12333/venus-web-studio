import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { wakeServer } from './lib/api.js'
import { initAnalytics } from './lib/analytics.js'
import { site } from './data/site.js'

// Demos load only when someone opens them, keeping the home page fast.
const Clinic = lazy(() => import('./demos/Clinic.jsx'))
const RealEstate = lazy(() => import('./demos/RealEstate.jsx'))
const Restaurant = lazy(() => import('./demos/Restaurant.jsx'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      // New page: start at the top immediately (no visible smooth-scroll animation).
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }
    // Arrived with a #section (e.g. "Back to veenus" from a demo): jump there once,
    // then drop the #section from the address so a refresh starts at the top again.
    const clean = () => window.history.replaceState(window.history.state, '', pathname + window.location.search)
    // If the visitor clicks/scrolls/touches first, their action wins over the arrival jump.
    const cancel = () => { clearTimeout(t); clean(); stop() }
    const events = ['click', 'wheel', 'touchstart', 'keydown']
    const stop = () => events.forEach((ev) => window.removeEventListener(ev, cancel, true))
    events.forEach((ev) => window.addEventListener(ev, cancel, true))
    const t = setTimeout(() => {
      stop()
      document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' })
      clean()
    }, 120)
    return () => { clearTimeout(t); stop() }
  }, [pathname, hash])
  return null
}

// In-page links ("#services", "/#work" while already on "/") scroll smoothly
// without leaving "#..." in the address bar.
function SmoothAnchors() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href*="#"]')
      if (!a || a.target === '_blank') return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!el) return
      e.preventDefault()
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}

export default function App() {
  // Render's free backend sleeps when idle; ping it as soon as anyone visits
  // so it's awake by the time they submit the contact form.
  useEffect(() => { wakeServer() }, [])
  // Google Analytics (does nothing until site.gaId is set).
  useEffect(() => { initAnalytics(site.gaId) }, [])

  return (
    <>
      <ScrollToTop />
      <SmoothAnchors />
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/demo/clinic" element={<Clinic />} />
        <Route path="/demo/real-estate" element={<RealEstate />} />
        <Route path="/demo/restaurant" element={<Restaurant />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  )
}
