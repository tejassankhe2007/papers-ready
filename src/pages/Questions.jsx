import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, FileQuestion } from 'lucide-react'
import tasks from '../data/tasks.json'

function UnknownTask() {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <FileQuestion aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        We couldn&apos;t find that service
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The link may be wrong, or this service is not available yet.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  )
}

function Questions() {
  const { id } = useParams()
  const navigate = useNavigate()
  const task = useMemo(() => tasks.find((item) => item.id === id), [id])
  const questions = task?.questions ?? []

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const headingRef = useRef(null)
  const isFirstRender = useRef(true)

  // Move focus to the new question heading so keyboard and screen-reader
  // users hear the question after tapping an option or pressing Back.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [currentIndex])

  if (!task || questions.length === 0) {
    return <UnknownTask />
  }

  const question = questions[currentIndex]

  if (!question) {
    return <UnknownTask />
  }

  const selectedValue = answers[question.id]
  const isLastQuestion = currentIndex === questions.length - 1
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100)

  function choose(value) {
    const nextAnswers = { ...answers, [question.id]: value }
    setAnswers(nextAnswers)

    if (isLastQuestion) {
      const query = new URLSearchParams(nextAnswers).toString()
      navigate(`/task/${task.id}/checklist?${query}`)
      return
    }

    setCurrentIndex((index) => index + 1)
  }

  function goBack() {
    if (currentIndex === 0) {
      navigate('/')
      return
    }
    setCurrentIndex((index) => index - 1)
  }

  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <button
        type="button"
        onClick={goBack}
        className="inline-flex min-h-touch items-center gap-2 rounded-lg px-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-primary"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        {currentIndex === 0 ? 'Back to home' : 'Back'}
      </button>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {task.name}
        </p>
        <p className="text-sm font-semibold text-slate-600">
          Question {currentIndex + 1} of {questions.length}
        </p>
      </div>

      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={`Question ${currentIndex + 1} of ${questions.length}`}
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h1
        id="question-label"
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 font-display text-2xl font-bold leading-tight text-primary focus:outline-none sm:text-3xl"
      >
        {question.label}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Choose the option that fits best.
      </p>

      <div
        className="mt-6 space-y-3"
        role="group"
        aria-labelledby="question-label"
      >
        {question.options.map((option) => {
          const selected = selectedValue === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => choose(option.value)}
              aria-pressed={selected}
              className={`flex min-h-touch w-full items-center justify-between gap-3 rounded-xl border-2 px-5 py-4 text-left text-base font-semibold transition-colors ${
                selected
                  ? 'border-primary bg-primary-light text-primary'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-primary/60 hover:bg-primary-light/50'
              }`}
            >
              <span className="flex-1">{option.label}</span>
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                  selected
                    ? 'border-primary bg-primary text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {selected && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Questions
