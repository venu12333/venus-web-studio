import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, ExternalLink, Mail, Sparkles } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import EmailLink from '../components/EmailLink.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { site, whatsappLink, industries, projects, features, process, plan, faqs, growthServices, appServices } from '../data/site.js'

function ProjectLink({ project, className, children }) {
  return project.url.startsWith('/')
    ? <Link to={project.url} className={className}>{children}</Link>
    : <a href={project.url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {/* Background: web-design workspace (code, landing page, tablet, phone) */}
      <picture>
        <source media="(min-width: 768px)" srcSet="/hero.jpg" />
        <img src="/hero-mobile.jpg" alt="" fetchPriority="high" className="animate-kenburns absolute inset-0 -z-10 h-full w-full object-cover object-right" />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/80 via-transparent to-transparent md:hidden" />
      <div aria-hidden="true" className="animate-float pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
      <div aria-hidden="true" className="animate-float pointer-events-none absolute bottom-0 left-1/3 -z-10 h-56 w-56 rounded-full bg-fuchsia-500/20 blur-3xl" style={{ animationDelay: '-3s' }} />

      <div className="container-x flex min-h-[640px] items-center py-20 sm:min-h-[720px]">
        <div className="max-w-2xl text-white">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <Sparkles className="h-4 w-4 text-amber-300" /> Websites, web apps & mobile apps
          </p>
          <h1 className="animate-rise mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: '120ms' }}>
            Hi, we're veenus. <br />
            <span className="animate-shimmer bg-gradient-to-r from-indigo-300 via-fuchsia-300 via-60% to-indigo-300 bg-clip-text text-transparent">We build websites that bring you customers.</span>
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg text-slate-200" style={{ animationDelay: '240ms' }}>
            Custom websites for <strong className="text-white">doctors & clinics</strong>, <strong className="text-white">real estate</strong>,
            <strong className="text-white"> restaurants</strong> and <strong className="text-white">businesses of every size</strong>, plus
            <strong className="text-white"> e-commerce, booking systems and mobile apps</strong> for bigger projects. Beautiful on every phone, tablet and laptop.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '360ms' }}>
            <a href="#contact" className="btn-primary">Get your website <ArrowRight className="h-4 w-4" /></a>
            <a href="#work" className="btn border border-white/40 text-white hover:bg-white/10">See our work</a>
          </div>
          <div className="animate-rise mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-200" style={{ animationDelay: '480ms' }}>
            {['Unlimited pages', 'Full SEO', 'Free maintenance & support'].map((t) => (
              <span key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-400" />{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const tickerItems = ['Doctors & Clinics', 'Real Estate', 'Restaurants & Cafés', 'Digital Marketing', 'SEO', 'Salons & Spas', 'Gyms & Fitness', 'Google Ads', 'Schools & Tutors', 'Web Apps', 'E-commerce', 'Mobile Apps', 'Dashboards & Portals']

function Ticker() {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {tickerItems.map((t) => <span key={t} className="flex items-center gap-10 whitespace-nowrap">{t}<span className="text-fuchsia-400">✦</span></span>)}
    </div>
  )
  return (
    <div className="marquee overflow-hidden border-b border-white/10 bg-ink py-2.5 text-xs font-semibold uppercase tracking-widest text-slate-300 sm:text-sm">
      <div className="animate-marquee flex w-max">{row(false)}{row(true)}</div>
    </div>
  )
}

function ServiceCard({ s }) {
  const inner = (
    <>
      <div className="relative h-44 overflow-hidden">
        <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute bottom-4 left-5 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/95 text-brand-600 shadow"><Icon name={s.icon} className="h-6 w-6" /></span>
          <h3 className="text-xl font-bold text-white drop-shadow">{s.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-slate-600">{s.blurb}</p>
        <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
          {s.features.map((f) => (
            <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />{f}</li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-1 pt-2 text-sm font-semibold text-brand-600 transition-all group-hover:gap-2">
          {s.demo ? 'View live demo' : 'Ask about your business'} <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </>
  )
  const cls = 'group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500'
  // The whole card is clickable: demo page if there is one, otherwise the contact form.
  return s.demo ? <Link to={s.demo} className={cls}>{inner}</Link> : <a href="#contact" className={cls}>{inner}</a>
}

function Services() {
  return (
    <section id="services" className="bg-slate-50 py-20 sm:py-28">
      <div className="container-x">
        <Reveal><SectionTitle eyebrow="Services" title="Websites built for your kind of business" text="Every industry needs different things. Tap a card to see a live demo." /></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {industries.map((s, i) => <Reveal key={s.key} delay={(i % 2) * 120} className="flex"><ServiceCard s={s} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}

function Apps() {
  return (
    <section id="apps" className="bg-ink py-20 text-white sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-fuchsia-300">Apps & larger projects</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Not just websites. Full web & mobile applications.</h2>
            <p className="mt-4 text-slate-300">From a one-page site to a complete platform. Our lead developer brings 9+ years of building large-scale systems for banking, insurance, media and hospitality companies.</p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {appServices.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-fuchsia-400/40 hover:bg-white/10">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-fuchsia-500 text-white">
                  <Icon name={a.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="mt-10 text-center"><a href="#contact" className="btn-primary">Discuss your project <ArrowRight className="h-4 w-4" /></a></div></Reveal>
      </div>
    </section>
  )
}

function Growth() {
  return (
    <section id="marketing" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal><SectionTitle eyebrow="More than websites" title="Digital marketing that grows your business" text="A great website is the start. We also help customers find you, trust you and choose you." /></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {growthServices.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-50 to-fuchsia-50 text-brand-600 transition group-hover:from-brand-600 group-hover:to-fuchsia-500 group-hover:text-white">
                  <Icon name={g.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{g.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{g.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="mt-10 text-center"><a href="#contact" className="btn-primary">Grow my business <ArrowRight className="h-4 w-4" /></a></div></Reveal>
      </div>
    </section>
  )
}

const workTabs = ['All', 'Client work', 'Education', 'Web apps', 'Live demos']

function Work() {
  const [tab, setTab] = useState('All')
  const shown = tab === 'All' ? projects : projects.filter((p) => p.category === tab)
  return (
    <section id="work" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal><SectionTitle eyebrow="Work" title="Real projects & live demos" text="Websites and web apps we've built. Open any demo to try a complete working site." /></Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects">
          {workTabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === t ? 'bg-ink text-white shadow' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {shown.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120}>
              <ProjectLink project={p} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="overflow-hidden bg-slate-100">
                  <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{p.type}</p>
                  <h3 className="mt-2 flex items-center gap-2 text-xl font-bold text-ink">{p.title} <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-brand-600" /></h3>
                  <p className="mt-3 text-slate-600">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{t}</span>)}
                  </div>
                </div>
              </ProjectLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="bg-ink py-20 text-slate-300 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-500">Why work with us</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Everything a business website needs, included</h2>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 100}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-500/50 hover:bg-white/10">
              <Icon name={f.icon} className="h-7 w-7 text-brand-500" />
              <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{f.text}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="Process" title="Simple, from first call to launch" />
        <ol className="mt-14 grid gap-6 md:grid-cols-5">
          {process.map((s, i) => (
            <li key={s.title} className="relative"><Reveal delay={i * 100}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.text}</p>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-slate-50 py-20 sm:py-28">
      <div className="container-x">
        <SectionTitle eyebrow="What you get" title="One package. Everything included." text="No page limits, no hidden extras. Tell us about your business and we'll send a clear quote within a day." />
        <Reveal><div className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-brand-500 bg-white shadow-xl ring-2 ring-brand-500">
          <div className="grid md:grid-cols-5">
            <div className="flex flex-col justify-between gap-8 bg-gradient-to-br from-brand-600 to-fuchsia-600 p-8 text-white md:col-span-2">
              <div>
                <h3 className="text-2xl font-extrabold">{plan.name}</h3>
                <p className="mt-2 text-white/80">{plan.for}</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold">{site.showPrices && plan.price ? plan.price : 'Custom quote'}</p>
                <p className="mt-1 text-sm text-white/80">Based on what your business needs</p>
                <a href="#contact" className="btn mt-6 w-full bg-white text-brand-700 hover:bg-brand-50">Get a quote</a>
              </div>
            </div>
            <ul className="grid gap-3 p-8 text-sm sm:grid-cols-2 md:col-span-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /><span className="text-slate-700">{f}</span></li>
              ))}
            </ul>
          </div>
        </div></Reveal>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container-x max-w-3xl">
        <SectionTitle eyebrow="FAQ" title="Questions people ask" />
        <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200">
          {faqs.map((f, i) => (
            <div key={f.q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-ink" aria-expanded={open === i}>
                {f.q}
                <ChevronDown className={`h-5 w-5 shrink-0 transition ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && <p className="px-6 pb-5 text-slate-600">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-brand-50 to-white py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle center={false} eyebrow="Contact" title="Let's build your website" text="Tell us a little about your business. We'll reply with ideas and a clear price, with no obligation." />
          <div className="mt-8 space-y-4">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-95">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
            <EmailLink className="btn ml-0 bg-gradient-to-r from-brand-600 to-fuchsia-500 text-white hover:brightness-110 sm:ml-3">
              <Mail className="h-5 w-5" aria-hidden="true" /> Email us
            </EmailLink>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Ticker />
        <Hero />
        <Services />
        <Apps />
        <Growth />
        <Work />
        <Features />
        <Process />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
