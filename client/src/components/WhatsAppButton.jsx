import { whatsappLink } from '../data/site.js'
import { Mail } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import EmailLink from './EmailLink.jsx'

export default function WhatsAppButton({ text }) {
  return (
    <>
    <EmailLink className="fixed bottom-[4.75rem] right-4 z-50 grid h-12 w-12 sm:bottom-24 sm:right-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-fuchsia-500 text-white shadow-xl shadow-black/20 transition hover:scale-105">
      <Mail className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
    </EmailLink>
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-50 grid h-12 w-12 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:scale-105"
    >
      <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
    </>
  )
}
