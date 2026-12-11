import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList } from 'lucide-react'

function Home() {
  return (
    <div className="container-page py-10 sm:py-16">
      <div className="max-w-2xl">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-sm font-semibold text-primary">
          <ClipboardList aria-hidden="true" className="h-4 w-4" />
          Know exactly which documents you need
        </p>
        <h1 className="font-display text-3xl font-bold leading-tight text-primary sm:text-5xl">
          Stop getting rejected at the counter.
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Answer a few simple questions and get a clear, official-source
          checklist for passports, licences, PAN, Aadhaar and more.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/about" className="btn-primary">
            Learn about the project
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <p className="mt-8 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          <strong className="text-slate-800">Step 1 setup complete.</strong> The
          task cards, question flow and checklists arrive in the next steps.
        </p>
      </div>
    </div>
  )
}

export default Home
