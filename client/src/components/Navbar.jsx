import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { site } from '../data/site.js'

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#work', label: 'Work' },
  { href: '/#process', label: 'Process' },
  { href: '/#pricing', label: 'Package' },
  { href: '/#faq', label: 'FAQ' },
]

export function Logo() {
  const [first, ...rest] = site.brand.split(' ')
  return (
    <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">{site.brand[0]}</span>
      <span>{first}<span className="text-brand-600">{rest.length ? ' ' + rest.join(' ') : ''}</span></span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <nav className="container-x flex h-16 items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-ink">{l.label}</a>
          ))}
          <a href="/#contact" className="btn-primary !py-2.5">Get a website</a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 font-medium text-slate-700 hover:bg-slate-50">{l.label}</a>
            ))}
            <a href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">Get a website</a>
          </div>
        </div>
      )}
    </header>
  )
}
