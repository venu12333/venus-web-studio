import { useState } from 'react'
import { Clock, Flame, Leaf, MapPin, Minus, Plus, ShoppingBag, UtensilsCrossed } from 'lucide-react'
import DemoBar from '../components/DemoBar.jsx'
import DemoForm from '../components/DemoForm.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { unsplash } from '../lib/img.js'

const menu = {
  Starters: [
    { name: 'Paneer Tikka', price: 280, veg: true, desc: 'Cottage cheese marinated in spiced yogurt, char-grilled in the tandoor.' },
    { name: 'Chicken 65', price: 320, veg: false, spicy: true, desc: 'Hyderabad’s favourite: crispy, fiery fried chicken with curry leaves.' },
    { name: 'Crispy Corn', price: 220, veg: true, desc: 'Golden corn tossed with peppers, onion and chaat masala.' },
    { name: 'Apollo Fish', price: 380, veg: false, spicy: true, desc: 'Boneless fish in a tangy, spicy Andhra-style coating.' },
  ],
  Biryani: [
    { name: 'Hyderabadi Chicken Dum Biryani', price: 360, veg: false, desc: 'Slow-cooked dum biryani with aged basmati and saffron.' },
    { name: 'Mutton Dum Biryani', price: 450, veg: false, desc: 'Tender mutton layered with fragrant rice, cooked on dum.' },
    { name: 'Veg Dum Biryani', price: 280, veg: true, desc: 'Seasonal vegetables and paneer with mint and fried onions.' },
  ],
  Curries: [
    { name: 'Butter Chicken', price: 380, veg: false, desc: 'Smoky tandoori chicken in a silky tomato-butter gravy.' },
    { name: 'Paneer Butter Masala', price: 320, veg: true, desc: 'Soft paneer in a rich, mildly sweet makhani gravy.' },
    { name: 'Gongura Mutton', price: 460, veg: false, spicy: true, desc: 'Andhra classic with tangy sorrel leaves.' },
    { name: 'Dal Tadka', price: 220, veg: true, desc: 'Yellow lentils tempered with ghee, garlic and cumin.' },
  ],
  Desserts: [
    { name: 'Double Ka Meetha', price: 180, veg: true, desc: 'Hyderabadi bread pudding with dry fruits and saffron.' },
    { name: 'Qubani Ka Meetha', price: 200, veg: true, desc: 'Stewed apricots served with fresh cream.' },
    { name: 'Gulab Jamun (2 pcs)', price: 120, veg: true, desc: 'Warm, soft dumplings in rose-cardamom syrup.' },
  ],
}

const DEMO_WHATSAPP = '910000000000'

export default function Restaurant() {
  const [tab, setTab] = useState('Starters')
  const [cart, setCart] = useState({})

  const allItems = Object.values(menu).flat()
  const lines = Object.entries(cart).filter(([, q]) => q > 0).map(([name, q]) => ({ ...allItems.find((i) => i.name === name), q }))
  const total = lines.reduce((s, l) => s + l.price * l.q, 0)
  const count = lines.reduce((s, l) => s + l.q, 0)
  const change = (name, d) => setCart((c) => ({ ...c, [name]: Math.max(0, (c[name] || 0) + d) }))

  const orderText = `Hi Spice Route! I'd like to order:\n${lines.map((l) => `• ${l.q} × ${l.name} (₹${l.price * l.q})`).join('\n')}\nTotal: ₹${total}`

  return (
    <div className="bg-[#fbf7f2] text-stone-700">
      <DemoBar label="restaurant" />
      <header className="sticky top-0 z-40 bg-[#1c1410]/95 text-amber-50 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-2 font-serif text-xl font-bold"><UtensilsCrossed className="h-5 w-5 text-amber-400" /> Spice Route Kitchen</div>
          <nav className="hidden gap-7 text-sm md:flex">
            <a href="#m-menu" className="hover:text-amber-300">Menu</a>
            <a href="#m-reserve" className="hover:text-amber-300">Reserve</a>
            <a href="#m-visit" className="hover:text-amber-300">Visit</a>
          </nav>
          <a href="#m-reserve" className="btn hidden whitespace-nowrap bg-amber-500 !py-2.5 text-stone-900 hover:bg-amber-400 sm:inline-flex">Book a table</a>
        </div>
      </header>

      <section className="relative grid min-h-[520px] place-items-center overflow-hidden text-center text-white">
        <img src={unsplash('photo-1585937421612-70a008356fbe', 1800)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative px-5">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">Authentic Hyderabadi & Andhra</p>
          <h1 className="mt-4 font-serif text-5xl font-bold sm:text-7xl">Every dish tells a story</h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/85">Slow-cooked dum biryanis, fiery Andhra curries and royal desserts, made fresh every day.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#m-menu" className="btn bg-amber-500 text-stone-900 hover:bg-amber-400">Order now</a>
            <a href="#m-reserve" className="btn border border-white/60 text-white hover:bg-white/10">Reserve a table</a>
          </div>
        </div>
      </section>

      <section id="m-menu" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="text-center font-serif text-4xl font-bold text-stone-900">Our menu</h2>
        <p className="mt-3 text-center text-stone-500">Add dishes and send your order to us on WhatsApp in one tap.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {Object.keys(menu).map((k) => (
            <button key={k} onClick={() => setTab(k)} className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === k ? 'bg-stone-900 text-amber-50' : 'bg-white text-stone-600 hover:bg-stone-100'}`}>{k}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {menu[tab].map((item) => {
            const q = cart[item.name] || 0
            return (
              <div key={item.name} className="flex items-start justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-stone-900">
                    <span className={`grid h-4 w-4 place-items-center rounded-sm border-2 ${item.veg ? 'border-green-600' : 'border-red-600'}`} title={item.veg ? 'Veg' : 'Non-veg'}>
                      <span className={`h-1.5 w-1.5 rounded-full ${item.veg ? 'bg-green-600' : 'bg-red-600'}`} />
                    </span>
                    {item.name}
                    {item.spicy && <Flame className="h-4 w-4 text-orange-500" aria-label="Spicy" />}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-500">{item.desc}</p>
                  <p className="mt-2 font-semibold text-amber-700">₹{item.price}</p>
                </div>
                {q === 0 ? (
                  <button onClick={() => change(item.name, 1)} className="shrink-0 rounded-full border border-amber-500 px-4 py-1.5 text-sm font-semibold text-amber-700 hover:bg-amber-50">Add</button>
                ) : (
                  <div className="flex shrink-0 items-center gap-3 rounded-full bg-amber-500 px-2 py-1 text-stone-900">
                    <button onClick={() => change(item.name, -1)} aria-label="Remove one"><Minus className="h-4 w-4" /></button>
                    <span className="w-4 text-center text-sm font-bold">{q}</span>
                    <button onClick={() => change(item.name, 1)} aria-label="Add one"><Plus className="h-4 w-4" /></button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-stone-400"><Leaf className="h-3.5 w-3.5 text-green-600" /> Green = veg · Red = non-veg · <Flame className="h-3.5 w-3.5 text-orange-500" /> = spicy</p>
      </section>

      <section id="m-reserve" className="scroll-mt-20 bg-[#1c1410] py-20 text-amber-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
          <img src={unsplash('photo-1414235077428-338989a2e8c0')} alt="Restaurant dining area" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div>
            <h2 className="font-serif text-4xl font-bold">Reserve a table</h2>
            <p className="mt-3 text-amber-100/70">Birthdays, family dinners or a quiet meal for two. We'll keep your table ready.</p>
            <div className="mt-8 rounded-3xl bg-white p-6">
              <DemoForm
                accent="bg-amber-600 hover:bg-amber-700"
                submitLabel="Reserve table"
                successText="Table reserved! See you soon."
                fields={[
                  { name: 'name', label: 'Name', required: true },
                  { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91' },
                  { name: 'date', label: 'Date', type: 'date', required: true },
                  { name: 'guests', label: 'Guests', required: true, options: ['1', '2', '3', '4', '5', '6', '7', '8+'] },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="m-visit" className="mx-auto grid max-w-6xl scroll-mt-20 gap-8 px-5 py-16 md:grid-cols-3">
        <div className="flex gap-3"><MapPin className="h-6 w-6 shrink-0 text-amber-600" /><div><p className="font-semibold text-stone-900">Location</p><p className="text-sm">Road No. 36, Jubilee Hills, Hyderabad (sample)</p></div></div>
        <div className="flex gap-3"><Clock className="h-6 w-6 shrink-0 text-amber-600" /><div><p className="font-semibold text-stone-900">Open daily</p><p className="text-sm">12:00 – 3:30 PM · 7:00 – 11:30 PM</p></div></div>
        <p className="text-xs text-stone-400 md:text-right">This is a demo website. The restaurant, menu and prices are sample data.</p>
      </section>

      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-50 p-4">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl bg-stone-900 p-4 text-white shadow-2xl">
            <div className="flex items-center gap-3"><ShoppingBag className="h-6 w-6 text-amber-400" /><div><p className="text-sm">{count} item{count > 1 ? 's' : ''}</p><p className="font-bold">₹{total}</p></div></div>
            <a href={`https://wa.me/${DEMO_WHATSAPP}?text=${encodeURIComponent(orderText)}`} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-95">
              <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
