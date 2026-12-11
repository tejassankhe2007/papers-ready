import { Link, useParams } from 'react-router-dom'

function Checklist() {
  const { id } = useParams()

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl font-bold text-primary sm:text-3xl">
        Checklist
      </h1>
      <p className="mt-3 text-slate-600">
        This is the checklist page for task <strong>{id}</strong>. The real
        checklist and readiness bar are added in Step 5.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  )
}

export default Checklist
