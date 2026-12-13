import { Mail, Phone, MapPin } from 'lucide-react'
import { site, whatsappLink } from '../data/site.js'
import { Logo } from './Navbar.jsx'
import EmailLink from './EmailLink.jsx'
import LinkedInIcon from './LinkedInIcon.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-x grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-slate-500">{site.tagline} Websites for doctors, real estate, restaurants and local businesses.</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-ink">Contact</p>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li><EmailLink className="flex items-center gap-2 hover:text-ink"><Mail className="h-4 w-4" />Email us</EmailLink></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">{site.phone} (WhatsApp)</a></li>
            {site.linkedin && (
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-ink"><LinkedInIcon />LinkedIn</a></li>
            )}
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" />{site.city}</li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-ink">Live demos</p>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li><a href="/demo/clinic" className="hover:text-ink">Clinic website</a></li>
            <li><a href="/demo/real-estate" className="hover:text-ink">Real estate website</a></li>
            <li><a href="/demo/restaurant" className="hover:text-ink">Restaurant website</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {site.brand}. All rights reserved.
      </div>
    </footer>
  )
}
