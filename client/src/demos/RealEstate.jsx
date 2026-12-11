import { useMemo, useState } from 'react'
import { BedDouble, Home, MapPin, Maximize, Search, X, Trees, Dumbbell, ShieldCheck, Car } from 'lucide-react'
import DemoBar from '../components/DemoBar.jsx'
import DemoForm from '../components/DemoForm.jsx'
import { unsplash } from '../lib/img.js'

const properties = [
  { id: 1, title: 'Skyline Residency', type: 'Apartment', location: 'Gachibowli', price: 8500000, beds: 3, sqft: 1650, img: 'photo-1545324418-cc1a3fa10c00', status: 'Ready to move' },
  { id: 2, title: 'Palm Grove Villa', type: 'Villa', location: 'Kokapet', price: 32000000, beds: 4, sqft: 4200, img: 'photo-1613490493576-7fde63acd811', status: 'Ready to move' },
  { id: 3, title: 'Lakeview Heights', type: 'Apartment', location: 'Kondapur', price: 6200000, beds: 2, sqft: 1180, img: 'photo-1502672260266-1c1ef2d93688', status: 'Under construction' },
  { id: 4, title: 'Green Meadows Plot', type: 'Plot', location: 'Shankarpally', price: 4500000, beds: 0, sqft: 2700, img: 'photo-1500382017468-9049fed747ef', status: 'HMDA approved' },
  { id: 5, title: 'Serene Villas', type: 'Villa', location: 'Tellapur', price: 21000000, beds: 4, sqft: 3600, img: 'photo-1580587771525-78b9dba3b914', status: 'Under construction' },
  { id: 6, title: 'Urban Nest', type: 'Apartment', location: 'Madhapur', price: 11500000, beds: 3, sqft: 1900, img: 'photo-1600607687939-ce8a6c25118c', status: 'Ready to move' },
  { id: 7, title: 'Hilltop Retreat', type: 'Villa', location: 'Gandipet', price: 45000000, beds: 5, sqft: 5500, img: 'photo-1600585154340-be6161a56a0c', status: 'Ready to move' },
  { id: 8, title: 'Sunrise Enclave', type: 'Apartment', location: 'Kokapet', price: 9800000, beds: 3, sqft: 1720, img: 'photo-1600566753190-17f0baa2a6c3', status: 'New launch' },
]

const budgets = [
  { label: 'Any budget', min: 0, max: Infinity },
  { label: 'Under ₹75 L', min: 0, max: 7500000 },
  { label: '₹75 L – ₹1.5 Cr', min: 7500000, max: 15000000 },
  { label: '₹1.5 Cr – ₹3 Cr', min: 15000000, max: 30000000 },
  { label: 'Above ₹3 Cr', min: 30000000, max: Infinity },
]

export const formatINR = (n) => (n >= 10000000 ? `₹${(n / 10000000).toFixed(2).replace(/\.?0+$/, '')} Cr` : `₹${(n / 100000).toFixed(0)} L`)

export default function RealEstate() {
  const [type, setType] = useState('All')
  const [location, setLocation] = useState('All')
  const [budget, setBudget] = useState(0)
  const [enquire, setEnquire] = useState(null)

  const locations = ['All', ...new Set(properties.map((p) => p.location))]
  const results = useMemo(() => {
    const b = budgets[budget]
    return properties.filter((p) =>
      (type === 'All' || p.type === type) &&
      (location === 'All' || p.location === location) &&
      p.price >= b.min && p.price < b.max)
  }, [type, location, budget])

  return (
    <div className="bg-stone-50 text-stone-700">
      <DemoBar label="real estate" />
      <header className="absolute inset-x-0 top-9 z-30 sm:top-10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 text-white">
          <div className="flex items-center gap-2 text-lg font-bold"><Home className="h-6 w-6 text-emerald-400" /> GreenNest Realty</div>
          <nav className="hidden gap-7 text-sm font-medium md:flex">
            <a href="#r-listings" className="hover:text-emerald-300">Properties</a>
            <a href="#r-why" className="hover:text-emerald-300">Why us</a>
            <a href="#r-contact" className="hover:text-emerald-300">Contact</a>
          </nav>
        </div>
      </header>

      <section className="relative grid min-h-[560px] place-items-center overflow-hidden">
        <img src={unsplash('photo-1512917774080-9991f1c4c750', 1800)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative mx-auto w-full max-w-4xl px-5 pt-16 text-center text-white">
          <h1 className="font-serif text-4xl font-bold leading-tight sm:text-6xl">Find a home you'll love in Hyderabad</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">Verified apartments, villas and plots across West Hyderabad. Site visits arranged within 24 hours.</p>
          <div className="mx-auto mt-10 grid max-w-3xl gap-3 rounded-2xl bg-white p-3 text-left text-stone-800 shadow-2xl sm:grid-cols-4">
            <select value={type} onChange={(e) => setType(e.target.value)} className="input !border-stone-200" aria-label="Property type">
              {['All', 'Apartment', 'Villa', 'Plot'].map((t) => <option key={t} value={t}>{t === 'All' ? 'All types' : t}</option>)}
            </select>
            <select value={location} onChange={(e) => setLocation(e.target.value)} className="input !border-stone-200" aria-label="Location">
              {locations.map((l) => <option key={l} value={l}>{l === 'All' ? 'All locations' : l}</option>)}
            </select>
            <select value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="input !border-stone-200" aria-label="Budget">
              {budgets.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
            </select>
            <a href="#r-listings" className="btn bg-emerald-600 text-white hover:bg-emerald-700"><Search className="h-4 w-4" /> Search</a>
          </div>
        </div>
      </section>

      <section id="r-listings" className="mx-auto max-w-6xl scroll-mt-4 px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">Featured properties</h2>
            <p className="mt-2 text-stone-500">{results.length} {results.length === 1 ? 'property' : 'properties'} found</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Apartment', 'Villa', 'Plot'].map((t) => (
              <button key={t} onClick={() => setType(t)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${type === t ? 'bg-emerald-600 text-white' : 'bg-white text-stone-600 hover:bg-stone-100'}`}>{t}</button>
            ))}
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white p-12 text-center">
            <p className="text-lg font-semibold text-stone-900">No properties match these filters.</p>
            <button onClick={() => { setType('All'); setLocation('All'); setBudget(0) }} className="mt-4 font-semibold text-emerald-700 underline">Clear filters</button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <article key={p.id} className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative">
                  <img src={unsplash(p.img, 800)} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-stone-800">{p.status}</span>
                  <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">{p.type}</span>
                </div>
                <div className="p-5">
                  <p className="text-2xl font-bold text-stone-900">{formatINR(p.price)}</p>
                  <h3 className="mt-1 font-semibold text-stone-800">{p.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-stone-500"><MapPin className="h-4 w-4" /> {p.location}, Hyderabad</p>
                  <div className="mt-4 flex gap-5 border-t border-stone-100 pt-4 text-sm text-stone-600">
                    {p.beds > 0 && <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {p.beds} BHK</span>}
                    <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4" /> {p.sqft.toLocaleString('en-IN')} {p.type === 'Plot' ? 'sq.ft plot' : 'sq.ft'}</span>
                  </div>
                  <button onClick={() => setEnquire(p)} className="btn mt-5 w-full bg-stone-900 text-white hover:bg-stone-700">Book a site visit</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="r-why" className="scroll-mt-4 bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-serif text-3xl font-bold text-stone-900 sm:text-4xl">Why buy with GreenNest</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [ShieldCheck, 'Verified listings', 'Every property is legally checked and RERA registered.'],
              [Car, 'Free site visits', 'Pick-up and drop for site visits across Hyderabad.'],
              [Trees, 'Prime locations', 'Close to IT corridors, schools and hospitals.'],
              [Dumbbell, 'Modern amenities', 'Clubhouse, gym, pool and 24×7 security.'],
            ].map(([I, t, d]) => (
              <div key={t} className="rounded-2xl bg-stone-50 p-6"><I className="h-8 w-8 text-emerald-600" /><h3 className="mt-4 font-semibold text-stone-900">{t}</h3><p className="mt-2 text-sm">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="r-contact" className="scroll-mt-4 bg-emerald-900 py-20 text-emerald-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">Talk to a property advisor</h2>
            <p className="mt-4 text-emerald-100/80">Tell us your budget and preferred area. We'll shortlist the best options and call you back.</p>
            <p className="mt-8 text-xs text-emerald-200/60">This is a demo website. Properties, prices and photos are sample data.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 sm:p-8">
            <DemoForm
              accent="bg-emerald-600 hover:bg-emerald-700"
              submitLabel="Get a call back"
              successText="Thanks! An advisor will call you within 24 hours."
              fields={[
                { name: 'name', label: 'Name', required: true },
                { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91' },
                { name: 'type', label: 'Looking for', required: true, options: ['Apartment', 'Villa', 'Plot'] },
                { name: 'budget', label: 'Budget', required: true, options: budgets.slice(1).map((b) => b.label) },
              ]}
            />
          </div>
        </div>
      </section>

      {enquire && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setEnquire(null)} role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-stone-900">Book a site visit</h3>
                <p className="text-sm text-stone-500">{enquire.title} · {enquire.location} · {formatINR(enquire.price)}</p>
              </div>
              <button onClick={() => setEnquire(null)} aria-label="Close"><X /></button>
            </div>
            <DemoForm
              className="mt-6"
              accent="bg-emerald-600 hover:bg-emerald-700"
              submitLabel="Confirm site visit"
              successText="Site visit requested! We'll call to confirm."
              fields={[
                { name: 'name', label: 'Name', required: true },
                { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91' },
                { name: 'date', label: 'Preferred date', type: 'date', required: true, full: true },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  )
}
