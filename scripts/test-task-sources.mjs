// Trust/data checks for every task. Run with: npm run test:data
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)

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

let failures = 0

for (const task of tasks) {
  const problems = []
  const require = (condition, message) => {
    if (!condition) problems.push(message)
  }

  const sources = Array.isArray(task.sources) ? task.sources : []
  const sourceUrls = new Set(sources.map((source) => source.url))
  const questions = Array.isArray(task.questions) ? task.questions : []
  const documents = Array.isArray(task.documents) ? task.documents : []
  const tips = Array.isArray(task.rejectionTips) ? task.rejectionTips : []
  const help = task.help && typeof task.help === 'object' ? task.help : null

  require(Boolean(task.id), 'task.id is missing')
  require(Boolean(task.name), 'task.name is missing')
  require(isHttps(task.officialLink), 'task.officialLink must be https')
  require(Boolean(task.whereToApply), 'task.whereToApply is missing')
  require(isValidDate(task.lastVerified), 'task.lastVerified is not a valid date')
  require(Array.isArray(task.unverified), 'task.unverified must be an array')

  require(
    questions.length >= 3 && questions.length <= 5,
    `task needs 3–5 questions (has ${questions.length})`,
  )
  for (const question of questions) {
    require(Boolean(question.id), 'a question is missing id')
    require(Boolean(question.label), `question ${question.id} is missing label`)
    require(
      Array.isArray(question.options) && question.options.length >= 2,
      `question ${question.id} needs at least 2 options`,
    )
    const values = (question.options ?? []).map((option) => option.value)
    require(
      new Set(values).size === values.length,
      `question ${question.id} has duplicate option values`,
    )
  }

  require(documents.length > 0, 'task has no documents')
  for (const document of documents) {
    require(
      Boolean(document.id) && Boolean(document.name) && Boolean(document.why),
      `document ${document.id ?? '?'} is missing id/name/why`,
    )
    require(
      Array.isArray(document.alternatives) &&
        document.alternatives.length > 0,
      `document ${document.id} has no alternatives`,
    )
    require(
      Boolean(document.ifMissing),
      `document ${document.id} has no ifMissing tip`,
    )
    require(
      sourceUrls.has(document.source),
      `document ${document.id} source is not in task.sources`,
    )
    require(
      document.showIf && typeof document.showIf === 'object',
      `document ${document.id} showIf must be an object`,
    )
  }

  require(tips.length >= 3, `task needs 3 rejection tips (has ${tips.length})`)
  for (const tip of tips) {
    require(Boolean(tip.title), 'a rejection tip is missing a title')
    require(Boolean(tip.fix), `rejection tip “${tip.title}” is missing a fix`)
    require(
      sourceUrls.has(tip.source),
      `rejection tip “${tip.title}” source is not in task.sources`,
    )
  }

  for (const field of ['fee', 'processingTime']) {
    const value = task[field]
    if (typeof value === 'string') {
      require(
        /official/i.test(value),
        `${field} string must tell the user to check the official site`,
      )
      continue
    }

    require(Boolean(value && value.summary), `${field}.summary is missing`)
    require(
      sourceUrls.has(value?.source),
      `${field}.source is not in task.sources`,
    )
  }

  require(Boolean(help), 'task.help is missing')
  if (help) {
    require(Boolean(help.intro), 'help.intro is missing')
    require(Boolean(help.note), 'help.note is missing')
    require(
      Array.isArray(help.channels) && help.channels.length > 0,
      'help.channels must contain at least one official help channel',
    )

    for (const channel of help.channels ?? []) {
      require(Boolean(channel.label), 'a help channel is missing a label')
      require(
        isHttps(channel.url),
        `help channel ${channel.label ?? '?'} url must be https`,
      )
      require(
        sourceUrls.has(channel.url),
        `help channel ${channel.label ?? '?'} url is not in task.sources`,
      )
      if (channel.phone) {
        require(
          /^\d{10,15}$/.test(channel.phone),
          `help channel ${channel.label ?? '?'} phone must contain 10–15 digits`,
        )
      }
    }
  }

  require(sources.length > 0, 'task has no sources')
  for (const source of sources) {
    require(Boolean(source.label), 'a source is missing a label')
    require(isHttps(source.url), `source ${source.url} must be https`)
    require(
      isValidDate(source.checked),
      `source ${source.url} checked date is invalid`,
    )
  }

  const ok = problems.length === 0
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${task.name ?? task.id}`)
  console.log(
    `      questions: ${questions.length} · documents: ${documents.length} · tips: ${tips.length} · help: ${help?.channels?.length ?? 0} · sources: ${sources.length} · unverified: ${(task.unverified ?? []).length}`,
  )
  for (const problem of problems) {
    console.log(`      - ${problem}`)
  }
  if (!ok) failures += 1
}

if (tasks.length === 0) {
  console.error('No tasks found in tasks.json')
  process.exit(1)
}

if (failures) {
  console.error(`\n${failures} task(s) failed trust checks`)
  process.exit(1)
}

console.log('\nAll task trust/source checks passed.')
