import { Link } from 'react-router-dom'
import { FileQuestion } from 'lucide-react'

function NotFound() {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <FileQuestion aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Go to home
      </Link>
    </div>
  )
}

export default NotFound
