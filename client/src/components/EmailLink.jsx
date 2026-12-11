import { mailtoLink } from '../data/site.js'

// Opens the visitor's email app. The address is built only on click, so it never appears
// in the page text or links (keeps spam bots from harvesting it).
export default function EmailLink({ children, className = '', label = 'Email us' }) {
  return (
    <a
      href="#contact"
      aria-label={label}
      data-email-link=""
      className={className}
      onClick={(e) => { e.currentTarget.href = mailtoLink() }}
    >
      {children}
    </a>
  )
}
