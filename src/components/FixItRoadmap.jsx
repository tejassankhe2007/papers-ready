import { CheckCircle2, Lock, Plus, Wrench } from 'lucide-react'
import fixItData from '../data/fixItData.json' with { type: 'json' }
import { useLanguage } from '../language.js'

const STATUS = {
  done: { Icon: CheckCircle2, label: 'Done' },
  needs_fix: { Icon: Wrench, label: 'Needs fix' },
  to_get: { Icon: Plus, label: 'To get' },
  blocked: { Icon: Lock, label: 'Blocked' },
}

function documentName(documentId, lang) {
  const doc = fixItData.documents.find((item) => item.id === documentId)
  if (!doc) return documentId
  return lang === 'hi' ? (doc.nameHi ?? doc.name) : doc.name
}

function FixItRoadmap({ roadmap }) {
  const { t, lang } = useLanguage()

  if (!Array.isArray(roadmap) || roadmap.length === 0) return null

  return (
    <ol className="space-y-3 border-l border-hairline pl-5">
      {roadmap.map((item) => {
        const config = STATUS[item.status] ?? STATUS.to_get
        const Icon = config.Icon
        const blockedBy = (item.blockedBy ?? []).map((id) => documentName(id, lang))

        return (
          <li key={item.documentId} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[30px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-hairline bg-surface text-ink"
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="rounded-field border border-hairline bg-surface-muted p-3">
              <p className="text-xs font-medium text-secondary">
                {t('Step')} {item.order}
              </p>
              <p className="mt-0.5 text-[15px] font-medium text-ink">
                {documentName(item.documentId, lang)}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-secondary">
                <Icon aria-hidden="true" className="h-4 w-4" />
                {t(config.label)}
              </p>
              {blockedBy.length > 0 && (
                <p className="mt-1 text-xs leading-relaxed text-secondary">
                  {t('Blocked by: {names}', { names: blockedBy.join(', ') })}
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default FixItRoadmap
