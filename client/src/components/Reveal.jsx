import { useEffect, useRef, useState } from 'react'

// Fades/slides its children in the first time they scroll into view.
// Content is never hidden from search engines or no-JS visitors (it only starts hidden after mount).
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [state, setState] = useState('static') // static -> hidden -> shown
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) return // already on screen: no animation needed
    setState('hidden')
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState('shown'); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal reveal-${state} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
