import { Link, useParams } from 'react-router-dom'

function TaskQuestions() {
  const { id } = useParams()

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl font-bold text-primary sm:text-3xl">
        Question flow
      </h1>
      <p className="mt-3 text-slate-600">
        This is the question page for task <strong>{id}</strong>. The real
        questions are added in Step 4.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  )
}

export default TaskQuestions
