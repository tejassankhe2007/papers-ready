// The import attribute keeps this module loadable by plain Node as well as by
// Vite, so the availability rules can be tested without a bundler.
import tasks from './tasks.json' with { type: 'json' }

/**
 * A task may only become clickable when its data is complete enough to build a
 * real checklist. `questions.length` alone is not enough: a task with questions
 * but no documents, or with conditions that point at options that do not exist,
 * would produce a broken checklist.
 *
 * This module is the single source of truth for that decision. The catalogue,
 * the question page, the checklist page and the tests all use it.
 */
export const MIN_QUESTIONS = 3
export const MAX_QUESTIONS = 5

const TASK_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

function isText(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(new Date(`${value}T00:00:00`).getTime())
  )
}

function isHttps(value) {
  return typeof value === 'string' && value.startsWith('https://')
}

/**
 * Check one task object. Returns every problem found, so a failing test can
 * say exactly what is missing instead of just "not available".
 */
export function validateTask(task) {
  const problems = []

  if (!task || typeof task !== 'object') {
    return { isComplete: false, problems: ['task is not an object'] }
  }

  if (!isText(task.id) || !TASK_ID_PATTERN.test(task.id)) {
    problems.push('id must be a lowercase slug')
  }
  if (!isText(task.name)) problems.push('name is missing')
  if (!isText(task.nameHi)) problems.push('nameHi is missing')
  if (!isHttps(task.officialLink)) problems.push('officialLink must be https')
  if (!isValidDate(task.lastVerified)) problems.push('lastVerified is invalid')

  // Questions: 3–5, unique ids, at least two real options each.
  const questions = Array.isArray(task.questions) ? task.questions : []
  if (questions.length < MIN_QUESTIONS || questions.length > MAX_QUESTIONS) {
    problems.push(`needs ${MIN_QUESTIONS}–${MAX_QUESTIONS} questions`)
  }

  const optionsByQuestion = new Map()
  const seenQuestionIds = new Set()

  for (const question of questions) {
    if (!isText(question?.id)) {
      problems.push('a question is missing its id')
      continue
    }
    if (seenQuestionIds.has(question.id)) {
      problems.push(`duplicate question id ${question.id}`)
    }
    seenQuestionIds.add(question.id)

    if (!isText(question.label)) {
      problems.push(`question ${question.id} is missing a label`)
    }

    const options = Array.isArray(question.options) ? question.options : []
    if (options.length < 2) {
      problems.push(`question ${question.id} needs at least 2 options`)
    }

    const values = new Set()
    for (const option of options) {
      if (!isText(option?.value)) {
        problems.push(`question ${question.id} has an option without a value`)
        continue
      }
      if (!isText(option.label)) {
        problems.push(`question ${question.id} option ${option.value} has no label`)
      }
      if (values.has(option.value)) {
        problems.push(`question ${question.id} repeats option ${option.value}`)
      }
      values.add(option.value)
    }
    optionsByQuestion.set(question.id, values)
  }

  // Documents: at least one, unique ids, and conditions that can actually match.
  const documents = Array.isArray(task.documents) ? task.documents : []
  if (documents.length === 0) problems.push('no documents')

  const seenDocumentIds = new Set()
  for (const document of documents) {
    if (!isText(document?.id)) {
      problems.push('a document is missing its id')
      continue
    }
    if (seenDocumentIds.has(document.id)) {
      problems.push(`duplicate document id ${document.id}`)
    }
    seenDocumentIds.add(document.id)

    if (!isText(document.name)) {
      problems.push(`document ${document.id} is missing a name`)
    }
    if (!isText(document.why)) {
      problems.push(`document ${document.id} is missing its why line`)
    }
    if (!document.showIf || typeof document.showIf !== 'object') {
      problems.push(`document ${document.id} needs a showIf object`)
      continue
    }

    for (const [questionId, allowed] of Object.entries(document.showIf)) {
      const values = optionsByQuestion.get(questionId)
      if (!values) {
        problems.push(
          `document ${document.id} depends on unknown question ${questionId}`,
        )
        continue
      }
      const accepted = Array.isArray(allowed) ? allowed : [allowed]
      if (accepted.length === 0) {
        problems.push(
          `document ${document.id} accepts no value for ${questionId}`,
        )
      }
      for (const value of accepted) {
        if (!values.has(value)) {
          problems.push(
            `document ${document.id} accepts ${questionId}=${value}, which is not an option`,
          )
        }
      }
    }
  }

  const sources = Array.isArray(task.sources) ? task.sources : []
  if (sources.length === 0) problems.push('no sources')

  const tips = Array.isArray(task.rejectionTips) ? task.rejectionTips : []
  if (tips.length === 0) problems.push('no rejection tips')

  return { isComplete: problems.length === 0, problems }
}

export function isTaskComplete(task) {
  return validateTask(task).isComplete
}

const dataById = new Map(
  (Array.isArray(tasks) ? tasks : []).map((task) => [task.id, task]),
)

/** The full task data, or null when the id is unknown. */
export function getTaskData(taskId) {
  if (typeof taskId !== 'string') return null
  return dataById.get(taskId) ?? null
}

/** True only when the task exists and its data can build a checklist. */
export function isTaskAvailable(taskId) {
  const task = getTaskData(taskId)
  return Boolean(task) && isTaskComplete(task)
}

export default isTaskComplete
