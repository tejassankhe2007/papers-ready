import { Link } from 'react-router-dom'

function SectionHeader({ title, description, action }) {
  return (
    <div
      className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
      data-reveal
    >
      <div className="max-w-2xl">
        <h2 className="text-display-sm text-balance">{title}</h2>
        {description && (
          <p className="mt-2 text-base leading-relaxed text-secondary">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          to={action.to}
          className="link-quiet inline-flex min-h-touch items-center text-sm"
        >
          {action.label}
        </Link>
      )}
    </div>
  )
}

export default SectionHeader
