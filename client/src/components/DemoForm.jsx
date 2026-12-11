import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

// Demo-only form: validates and shows a success message, sends nothing.
export default function DemoForm({ fields, submitLabel, successText, accent = 'bg-brand-600 hover:bg-brand-700', className = '' }) {
  const [done, setDone] = useState(false)
  if (done) {
    return (
      <div className={`flex flex-col items-center gap-3 py-10 text-center ${className}`}>
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <p className="text-lg font-semibold text-slate-900">{successText}</p>
        <p className="text-sm text-slate-500">(Demo: nothing was actually sent.)</p>
        <button onClick={() => setDone(false)} className="text-sm font-semibold underline">Fill again</button>
      </div>
    )
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {fields.map((f) => (
        <label key={f.name} className={`block text-sm font-medium text-slate-800 ${f.full ? 'sm:col-span-2' : ''}`}>
          {f.label}
          {f.options ? (
            <select required={f.required} className="input mt-1.5" defaultValue="">
              <option value="" disabled>Select…</option>
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === 'textarea' ? (
            <textarea rows={3} className="input mt-1.5" placeholder={f.placeholder} />
          ) : (
            <input type={f.type || 'text'} required={f.required} className="input mt-1.5" placeholder={f.placeholder} min={f.min} />
          )}
        </label>
      ))}
      <button type="submit" className={`btn sm:col-span-2 text-white ${accent}`}>{submitLabel}</button>
    </form>
  )
}
