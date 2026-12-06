import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-medium tracking-tight">Page not found</h1>
      <p className="mt-2 text-ink-2">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  )
}
