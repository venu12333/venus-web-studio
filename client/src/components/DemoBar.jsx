import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { site } from '../data/site.js'

// Thin strip on top of every demo, so visitors know it's a sample and can get one.
export default function DemoBar({ label }) {
  return (
    <div className="relative z-50 bg-ink text-xs text-slate-300 sm:text-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link to="/#work" className="flex items-center gap-1 hover:text-white"><ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Back to</span> {site.brand}</Link>
        <span className="hidden md:inline">Demo {label} website by {site.owner}. All names & details are sample data.</span>
        <Link to="/#contact" className="rounded-full bg-white px-3 py-1 font-semibold text-ink hover:bg-slate-200">Get one like this</Link>
      </div>
    </div>
  )
}
