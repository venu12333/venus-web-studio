import { useEffect, useRef, useState } from 'react'

// Fades/slides its children in the first time they reach the screen.
// Content is never hidden from search engines or no-JS visitors (it only starts hidden after mount),
// and anything scrolled past (even in one big jump) is revealed too, so nothing can stay invisible.
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [state, setState] = useState('static') // static -> hidden -> shown
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reached = () => el.getBoundingClientRect().top < window.innerHeight
    if (reached()) return // already on screen (or above): no animation needed
    setState('hidden')
    let frame = 0
    const check = () => {
      frame = 0
      if (reached()) { setState('shown'); cleanup() }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check) }
    const cleanup = () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return cleanup
  }, [])
  return (
    <div ref={ref} className={`reveal reveal-${state} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}
