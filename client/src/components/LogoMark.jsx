import { useId } from 'react'

// veenus logo mark: the two "e"s of veenus, interlocked ("you + us").
export default function LogoMark({ className = 'h-9 w-9' }) {
  const id = useId()
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#d946ef" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
      <g fill="none" strokeWidth="5" strokeLinecap="round">
        <path d="M14 32 H34 M34 32 A10 10 0 1 0 31.07 39.07" stroke="#fff" />
        <path d="M30 32 H50 M50 32 A10 10 0 1 0 47.07 39.07" stroke="#fde68a" />
      </g>
    </svg>
  )
}
