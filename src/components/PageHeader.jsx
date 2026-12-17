import Breadcrumbs from './Breadcrumbs.jsx'

function PageHeader({ title, description, breadcrumbs = [], children }) {
  return (
    <section className="border-b border-hairline bg-surface print:hidden">
      <div className="container-page py-9 sm:py-12">
        {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="animate-up-fast text-display-md text-balance">{title}</h1>
            {description && (
              <p
                className="mt-3 animate-up-fast text-base leading-relaxed text-secondary [animation-delay:80ms]"
              >
                {description}
              </p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

export default PageHeader
