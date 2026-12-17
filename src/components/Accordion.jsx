import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/**
 * Single collapsible section. The panel stays mounted so the height can
 * animate with the CSS grid trick; `inert` keeps hidden links out of the tab
 * order and the accessibility tree. Reduced motion is handled globally.
 */
function Accordion({
  title,
  subtitle,
  defaultOpen = false,
  children,
  className = '',
}) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div
      className={`rounded-field border border-hairline bg-surface shadow-sm ${className}`}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-touch w-full items-center justify-between gap-3 rounded-field px-4 py-3 text-left text-sm font-medium text-ink transition-colors duration-300 ease-gsd hover:bg-surface-muted"
      >
        <span className="min-w-0">
          <span className="block">{title}</span>
          {subtitle && (
            <span className="mt-0.5 block text-xs font-normal text-secondary">
              {subtitle}
            </span>
          )}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 text-secondary transition-transform duration-300 ease-gsd ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-[400ms] ease-gsd ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 text-sm leading-relaxed text-secondary">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Accordion
