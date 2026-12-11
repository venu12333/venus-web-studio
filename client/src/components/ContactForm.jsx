import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { sendContact } from '../lib/api.js'
import { whatsappLink } from '../data/site.js'

const empty = { name: '', phone: '', email: '', business: '', message: '', website: '' }

export default function ContactForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    setError('')
    try {
      await sendContact(form)
      setStatus('sent')
      setForm(empty)
    } catch (err) {
      setError(err.name === 'AbortError' ? 'The server took too long. Please message us on WhatsApp.' : err.message)
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <h3 className="text-xl font-bold text-ink">Thanks! We got your message.</h3>
        <p className="text-slate-600">We'll get back to you within a few hours. For a quicker reply, message us on WhatsApp.</p>
        <button onClick={() => setStatus('idle')} className="btn-ghost mt-2">Send another message</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">Your name *
          <input required minLength={2} maxLength={80} value={form.name} onChange={set('name')} className="input mt-1.5" placeholder="Dr. Ravi Kumar" />
        </label>
        <label className="block text-sm font-medium text-ink">Phone / WhatsApp *
          <input required type="tel" pattern="[0-9+\s\-]{8,16}" title="Enter a valid phone number" value={form.phone} onChange={set('phone')} className="input mt-1.5" placeholder="+91 98765 43210" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">Email
          <input type="email" maxLength={120} value={form.email} onChange={set('email')} className="input mt-1.5" placeholder="you@example.com" />
        </label>
        <label className="block text-sm font-medium text-ink">Type of business *
          <select required value={form.business} onChange={set('business')} className="input mt-1.5">
            <option value="">Select…</option>
            <option>Doctor / Clinic / Hospital</option>
            <option>Real Estate</option>
            <option>Restaurant / Café</option>
            <option>Shop / Local Business</option>
            <option>Personal / Portfolio</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium text-ink">Tell us about your website
        <textarea rows={4} maxLength={2000} value={form.message} onChange={set('message')} className="input mt-1.5 resize-y" placeholder="What does your business do? Do you have a website now?" />
      </label>
      {/* Honeypot: hidden from people, bots fill it in */}
      <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {status === 'error' && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {error} <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
        </p>
      )}
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70">
        {status === 'sending' ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>) : 'Send message'}
      </button>
      <p className="text-center text-xs text-slate-500">We reply within a few hours. Your details are never shared.</p>
    </form>
  )
}
