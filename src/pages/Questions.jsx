import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, FileQuestion, Info } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import tasks from '../data/tasks.json'
import { buildChecklistPath } from '../utils/shareLink.js'

function UnknownTask() {
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-box bg-surface-muted text-ink">
        <FileQuestion aria-hidden="true" className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-display-sm text-balance">
        We couldn&apos;t find that service
      </h1>
      <p className="mt-2 max-w-md text-secondary">
        The link may be wrong, or this service is not available yet.
      </p>
      <Link to="/services" className="btn-primary mt-6">
        Go to services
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
  const optionRefs = useRef([])
  const isFirstRender = useRef(true)

  // Move focus to the new question heading so keyboard and screen-reader
  // users hear the question after pressing Next or Back.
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
  const selectedIndex = question.options.findIndex(
    (option) => option.value === selectedValue,
  )
  const isLastQuestion = currentIndex === questions.length - 1
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100)
  const tabbableIndex = selectedIndex >= 0 ? selectedIndex : 0

  function select(value) {
    setAnswers((previous) => ({ ...previous, [question.id]: value }))
  }

  function goNext() {
    if (!selectedValue) return

    if (isLastQuestion) {
      navigate(buildChecklistPath(task, answers))
      return
    }

    setCurrentIndex((index) => index + 1)
  }

  function goBack() {
    if (currentIndex === 0) {
      navigate(`/task/${task.id}`)
      return
    }

    setCurrentIndex((index) => index - 1)
  }

  function handleKeyDown(event) {
    const count = question.options.length
    const focusedRadio = event.target.closest?.('[role="radio"]')
    const focusedIndex = optionRefs.current.indexOf(focusedRadio)
    // Fall back to the focused radio when nothing is selected yet, so the
    // first arrow press moves to the next option instead of selecting this one.
    const baseIndex = selectedIndex >= 0 ? selectedIndex : focusedIndex
    let nextIndex = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = baseIndex < 0 ? 0 : (baseIndex + 1) % count
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = baseIndex < 0 ? count - 1 : (baseIndex - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex === null) return

    event.preventDefault()
    const option = question.options[nextIndex]
    if (!option) return
    select(option.value)
    optionRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="container-narrow py-8 pb-28 sm:py-12 lg:pb-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: task.name, to: `/task/${task.id}` },
          { label: 'Questions' },
        ]}
      />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-secondary">
          Question {currentIndex + 1} of {questions.length}
        </p>
        <Link to={`/task/${task.id}`} className="badge-neutral hover:text-ink">
          {task.name}
        </Link>
      </div>

      <div
        className="mt-3 h-1.5 overflow-hidden rounded-pill bg-hairline"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={`Question ${currentIndex + 1} of ${questions.length}`}
      >
        <div
          className="h-full rounded-pill bg-ink transition-[width] duration-300 ease-gsd"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        key={currentIndex}
        className="mt-6 animate-nudge rounded-panel border border-hairline bg-surface p-5 shadow-sm sm:p-8"
      >
        <h1
          id="question-label"
          ref={headingRef}
          tabIndex={-1}
          className="text-display-sm text-balance focus:outline-none"
        >
          {question.label}
        </h1>

        {question.labelHi && (
          <p
            className="mt-3 font-devanagari text-base leading-relaxed text-secondary"
            lang="hi"
          >
            {question.labelHi}
          </p>
        )}

        {question.why && (
          <p className="mt-4 flex gap-2 text-sm leading-relaxed text-secondary">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
            <span>
              <span className="text-ink">Why we ask: </span>
              {question.why}
            </span>
          </p>
        )}

        <p id="question-hint" className="mt-4 text-sm text-secondary">
          Choose the option that fits best.
        </p>

        <div
          role="radiogroup"
          aria-labelledby="question-label"
          aria-describedby="question-hint"
          onKeyDown={handleKeyDown}
          className="mt-4 space-y-3"
        >
          {question.options.map((option, index) => {
            const selected = option.value === selectedValue

            return (
              <button
                key={option.value}
                ref={(node) => {
                  optionRefs.current[index] = node
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                tabIndex={index === tabbableIndex ? 0 : -1}
                onClick={() => select(option.value)}
                className={`group flex min-h-[64px] w-full items-center justify-between gap-3 rounded-field border-2 px-4 py-4 text-left text-base transition-colors duration-300 ease-gsd focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-page sm:px-5 ${
                  selected
                    ? 'border-ink bg-ink text-on-ink'
                    : 'border-hairline-strong bg-surface text-ink hover:border-ink hover:bg-ink hover:text-on-ink focus-visible:border-ink focus-visible:bg-ink focus-visible:text-on-ink'
                }`}
              >
                <span className="min-w-0">
                  <span className="block font-medium">{option.label}</span>
                  {option.labelHi && (
                    <span
                      className={`mt-1 block font-devanagari text-sm font-normal transition-colors duration-300 ease-gsd ${
                        selected
                          ? 'text-on-ink-muted'
                          : 'text-secondary group-hover:text-on-ink-muted group-focus-visible:text-on-ink-muted'
                      }`}
                      lang="hi"
                    >
                      {option.labelHi}
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ease-gsd ${
                    selected
                      ? 'animate-check-pop bg-lime text-ink'
                      : 'border-2 border-hairline-strong bg-transparent group-hover:border-on-ink/40 group-focus-visible:border-on-ink/40'
                  }`}
                >
                  {selected && <Check className="h-4 w-4" strokeWidth={3} />}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 rounded-card border border-hairline bg-surface p-3 shadow-sm max-sm:fixed max-sm:inset-x-0 max-sm:bottom-0 max-sm:z-40 max-sm:animate-slide-up max-sm:rounded-none max-sm:border-x-0 max-sm:border-b-0 max-sm:bg-surface/95 max-sm:p-4 max-sm:backdrop-blur-xl">
        <button type="button" onClick={goBack} className="btn-secondary">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={!selectedValue}
          className="btn-primary"
        >
          {isLastQuestion ? 'Get my checklist' : 'Next'}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

export default Questions
