import { Stethoscope, Building2, UtensilsCrossed, Store, Smartphone, Zap, Search, MessageCircle, ShieldCheck, Wrench, Code2, Circle } from 'lucide-react'

// Lets data files refer to icons by name, e.g. icon: 'Stethoscope'.
// Add new icons here when you use them in data/site.js.
const icons = { Stethoscope, Building2, UtensilsCrossed, Store, Smartphone, Zap, Search, MessageCircle, ShieldCheck, Wrench, Code2 }

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Circle
  return <Cmp aria-hidden="true" {...props} />
}
