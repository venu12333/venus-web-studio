import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import { wakeServer } from './lib/api.js'

// Demos load only when someone opens them, keeping the home page fast.
const Clinic = lazy(() => import('./demos/Clinic.jsx'))
const RealEstate = lazy(() => import('./demos/RealEstate.jsx'))
const Restaurant = lazy(() => import('./demos/Restaurant.jsx'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Wait a moment for layout (styles, lazy pages) before jumping to the section.
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView(), 120)
    return () => clearTimeout(t)
  }, [pathname, hash])
  return null
}

export default function App() {
  // Render's free backend sleeps when idle; ping it as soon as anyone visits
  // so it's awake by the time they submit the contact form.
  useEffect(() => { wakeServer() }, [])

  return (
    <>
      <ScrollToTop />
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
