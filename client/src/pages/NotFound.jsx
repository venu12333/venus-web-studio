import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="text-6xl font-extrabold text-brand-600">404</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">Page not found</h1>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </main>
  )
}
