import { Link, useParams, useSearchParams } from 'react-router-dom'

function Checklist() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const answers = Object.fromEntries(searchParams.entries())
  const hasAnswers = Object.keys(answers).length > 0

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl font-bold text-primary sm:text-3xl">
        Checklist
      </h1>
      <p className="mt-3 text-slate-600">
        This is the checklist page for task <strong>{id}</strong>. The real
        checklist and readiness bar are added in Step 5.
      </p>

      {hasAnswers && (
        <div className="card mt-6">
          <h2 className="font-semibold text-slate-900">
            Answers received from Step 4
          </h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {Object.entries(answers).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2"
              >
                <dt className="font-medium text-slate-600">{key}</dt>
                <dd className="font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  )
}

export default Checklist
