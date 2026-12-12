import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, FileQuestion } from 'lucide-react'
import ComingSoon from './ComingSoon.jsx'
import { getCatalogTask } from '../data/taskCatalog.js'
import { getTaskData, isTaskComplete } from '../data/taskAvailability.js'
import { buildChecklistPath } from '../utils/shareLink.js'
import {
  getDraftStorage,
  readDraft,
  writeDraft,
} from '../utils/questionDraft.js'
import { useLanguage } from '../i18n/useLanguage.js'

function UnknownTask() {
  const { t } = useLanguage()

  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <FileQuestion aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        {t('errors.unknownServiceTitle')}
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        {t('errors.unknownServiceBody')}
      </p>
      <Link to="/" className="btn-primary mt-6">
        {t('errors.backHome')}
      </Link>
    </div>
  )
}

function QuestionFlow({ task }) {
  const navigate = useNavigate()
  const { t, field } = useLanguage()
  const questions = task.questions

  // Answers and the current position live in sessionStorage, so pressing Back
  // from the checklist or refreshing this page keeps earlier answers. The flow
  // is keyed by task id, so each service reads its own draft.
  const [draft, setDraft] = useState(() => readDraft(getDraftStorage(), task))
  const { answers, currentIndex } = draft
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

  const question = questions[currentIndex]

  if (!question) {
    return <UnknownTask />
  }

  const selectedValue = answers[question.id]
  const isLastQuestion = currentIndex === questions.length - 1
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100)
  const taskName = field(task, 'name')
  const questionLabel = field(question, 'label')

  function saveDraft(nextAnswers, nextIndex) {
    writeDraft(getDraftStorage(), task, {
      answers: nextAnswers,
      currentIndex: nextIndex,
    })
    setDraft({ answers: nextAnswers, currentIndex: nextIndex })
  }

  function choose(value) {
    const nextAnswers = { ...answers, [question.id]: value }

    if (isLastQuestion) {
      writeDraft(getDraftStorage(), task, {
        answers: nextAnswers,
        currentIndex,
      })
      setDraft({ answers: nextAnswers, currentIndex })
      navigate(buildChecklistPath(task, nextAnswers))
      return
    }

    saveDraft(nextAnswers, currentIndex + 1)
  }

  function goBack() {
    if (currentIndex === 0) {
      navigate('/')
      return
    }
    saveDraft(answers, currentIndex - 1)
  }

  return (
    <div className="container-page max-w-2xl py-8 sm:py-12">
      <button
        type="button"
        onClick={goBack}
        className="inline-flex min-h-touch items-center gap-2 rounded-lg px-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-primary"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        {currentIndex === 0 ? t('common.backHome') : t('questions.back')}
      </button>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">
          {taskName}
        </p>
        <p className="text-sm font-semibold text-slate-600">
          {t('questions.questionOf', {
            current: currentIndex + 1,
            total: questions.length,
          })}
        </p>
      </div>

      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        aria-label={t('questions.progressLabel', {
          current: currentIndex + 1,
          total: questions.length,
        })}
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
        {questionLabel}
      </h1>
      <p className="mt-2 text-sm text-slate-500">{t('questions.chooseBest')}</p>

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
              <span className="flex-1">{field(option, 'label')}</span>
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

/**
 * Route wrapper. It chooses between the question flow, the Coming soon page and
 * the not-found state, and keys the flow by task id so switching services
 * loads that service's own saved answers.
 */
function Questions() {
  const { id } = useParams()
  const task = useMemo(() => getTaskData(id), [id])
  const catalogTask = useMemo(() => getCatalogTask(id), [id])

  if (!task || !isTaskComplete(task)) {
    return catalogTask ? <ComingSoon task={catalogTask} /> : <UnknownTask />
  }

  return <QuestionFlow key={task.id} task={task} />
}

export default Questions
