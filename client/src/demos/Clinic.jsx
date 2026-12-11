import { Baby, Bone, Clock, HeartPulse, MapPin, Phone, ShieldCheck, Stethoscope, Syringe, Activity, Award } from 'lucide-react'
import DemoBar from '../components/DemoBar.jsx'
import DemoForm from '../components/DemoForm.jsx'
import { unsplash } from '../lib/img.js'

const services = [
  { icon: Stethoscope, name: 'General Medicine', text: 'Fever, infections, BP, diabetes and routine check-ups.' },
  { icon: Baby, name: 'Paediatrics', text: 'Newborn care, vaccinations and child growth monitoring.' },
  { icon: HeartPulse, name: 'Cardiology', text: 'ECG, heart check-ups and long-term cardiac care.' },
  { icon: Bone, name: 'Orthopaedics', text: 'Joint pain, fractures, sports injuries and physiotherapy.' },
  { icon: Syringe, name: 'Lab & Diagnostics', text: 'Blood tests and reports, with home sample collection.' },
  { icon: Activity, name: 'Health Packages', text: 'Full-body preventive check-ups for every age.' },
]

const doctors = [
  { name: 'Dr. Anjali Rao', role: 'General Physician', quals: 'MBBS, MD (General Medicine)', years: 12, initials: 'AR' },
  { name: 'Dr. Kiran Varma', role: 'Paediatrician', quals: 'MBBS, DCH, MD (Paediatrics)', years: 9, initials: 'KV' },
  { name: 'Dr. Suresh Menon', role: 'Orthopaedic Surgeon', quals: 'MBBS, MS (Ortho)', years: 15, initials: 'SM' },
]

const timings = [
  ['Monday – Friday', '9:00 AM – 1:00 PM, 5:00 – 9:00 PM'],
  ['Saturday', '9:00 AM – 2:00 PM'],
  ['Sunday', 'Emergency only'],
]

export default function Clinic() {
  return (
    <div className="bg-white font-sans text-slate-700">
      <DemoBar label="clinic" />
      <header className="sticky top-0 z-40 border-b border-teal-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-2 text-lg font-bold text-teal-800">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-600 text-white"><HeartPulse className="h-5 w-5" /></span>
            CareWell Clinic
          </div>
          <nav className="hidden gap-7 text-sm font-medium md:flex">
            <a href="#c-services" className="hover:text-teal-700">Services</a>
            <a href="#c-doctors" className="hover:text-teal-700">Doctors</a>
            <a href="#c-timings" className="hover:text-teal-700">Timings</a>
            <a href="#c-contact" className="hover:text-teal-700">Contact</a>
          </nav>
          <a href="#c-book" className="btn hidden whitespace-nowrap bg-teal-600 !py-2.5 text-white hover:bg-teal-700 sm:inline-flex">Book appointment</a>
        </div>
      </header>

      <section className="bg-gradient-to-br from-teal-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5 text-sm font-medium text-teal-800"><ShieldCheck className="h-4 w-4" /> Multi-speciality clinic · Since 2012</p>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">Caring for your family's health, every day.</h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">Experienced doctors, an in-house lab and same-day appointments, all under one roof in Kondapur, Hyderabad.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#c-book" className="btn bg-teal-600 text-white hover:bg-teal-700">Book an appointment</a>
              <a href="tel:+910000000000" className="btn border border-teal-200 text-teal-800 hover:bg-teal-50"><Phone className="h-4 w-4" /> Call clinic</a>
            </div>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center">
              {[['3', 'Specialist doctors'], ['6', 'Departments'], ['7 days', 'Open']].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white p-4 shadow-sm"><p className="text-2xl font-bold text-teal-700">{n}</p><p className="text-xs text-slate-500">{l}</p></div>
              ))}
            </div>
          </div>
          <img src={unsplash('photo-1631217868264-e5b90bb7e133')} alt="Clinic consultation room" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl" />
        </div>
      </section>

      <section id="c-services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="text-center font-serif text-3xl font-bold text-slate-900 sm:text-4xl">Our services</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: I, name, text }) => (
            <div key={name} className="rounded-2xl border border-slate-100 p-6 shadow-sm transition hover:border-teal-200 hover:shadow-md">
              <I className="h-8 w-8 text-teal-600" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{name}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="c-doctors" className="scroll-mt-20 bg-teal-50/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-serif text-3xl font-bold text-slate-900 sm:text-4xl">Meet our doctors</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {doctors.map((d) => (
              <div key={d.name} className="rounded-2xl bg-white p-6 text-center shadow-sm">
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl font-bold text-white">{d.initials}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{d.name}</h3>
                <p className="text-sm font-medium text-teal-700">{d.role}</p>
                <p className="mt-2 text-sm text-slate-500">{d.quals}</p>
                <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800"><Award className="h-3.5 w-3.5" /> {d.years}+ years experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="c-book" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-5 py-20 lg:grid-cols-5">
        <div id="c-timings" className="scroll-mt-20 lg:col-span-2">
          <h2 className="font-serif text-3xl font-bold text-slate-900">Clinic timings</h2>
          <ul className="mt-6 space-y-3">
            {timings.map(([d, t]) => (
              <li key={d} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"><Clock className="mt-0.5 h-5 w-5 text-teal-600" /><div><p className="font-semibold text-slate-900">{d}</p><p className="text-sm text-slate-600">{t}</p></div></li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-100 p-6 shadow-lg sm:p-8 lg:col-span-3">
          <h2 className="font-serif text-2xl font-bold text-slate-900">Request an appointment</h2>
          <p className="mt-1 text-sm text-slate-500">We'll call you to confirm the time.</p>
          <DemoForm
            className="mt-6"
            accent="bg-teal-600 hover:bg-teal-700"
            submitLabel="Request appointment"
            successText="Appointment requested! The clinic will call you shortly."
            fields={[
              { name: 'name', label: 'Patient name', required: true, placeholder: 'Full name' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+91' },
              { name: 'dept', label: 'Department', required: true, options: services.map((s) => s.name) },
              { name: 'date', label: 'Preferred date', type: 'date', required: true },
              { name: 'note', label: 'Reason for visit (optional)', type: 'textarea', full: true, placeholder: 'Briefly describe your concern' },
            ]}
          />
        </div>
      </section>

      <section id="c-contact" className="scroll-mt-20 bg-slate-900 text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-bold text-white">Visit us</h2>
            <p className="mt-4 flex items-start gap-2"><MapPin className="mt-1 h-5 w-5 shrink-0 text-teal-400" /> 2nd Floor, Sample Towers, Kondapur, Hyderabad 500084</p>
            <p className="mt-3 flex items-center gap-2"><Phone className="h-5 w-5 text-teal-400" /> +91 00000 00000</p>
            <p className="mt-8 text-xs text-slate-500">This is a demo website. Names, doctors and contact details are fictional.</p>
          </div>
          <iframe title="Clinic location" className="h-64 w-full rounded-2xl border-0" loading="lazy" src="https://www.google.com/maps?q=Kondapur,Hyderabad&output=embed" />
        </div>
      </section>
    </div>
  )
}
