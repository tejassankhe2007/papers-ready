import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { useLanguage } from '../language.js'
import { bankComparison } from '../data/bankComparison.js'
import { formatDate } from '../utils/format.js'

const filters = [
  { id: 'zero', label: 'Zero balance', labelHi: 'शून्य बैलेंस' },
  { id: 'student', label: 'Student', labelHi: 'छात्र' },
  { id: 'salaried', label: 'Salaried', labelHi: 'वेतनभोगी' },
]

function BankComparison() {
  const { lang, t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState('')
  const visibleBanks = useMemo(
    () => bankComparison.filter((bank) => !activeFilter || bank.filters.includes(activeFilter)),
    [activeFilter],
  )
  const dateLocale = lang === 'hi' ? 'hi-IN' : 'en-IN'

  return (
    <section className="container-page pb-10 sm:pb-14" aria-labelledby="bank-comparison-heading">
      <div className="card">
        <div className="max-w-2xl">
          <h2 id="bank-comparison-heading" className="text-display-sm text-balance">
            {t('Which bank suits you?')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {t('Compare basic account types, minimum balances and debit card annual fees.')}
          </p>
        </div>

        <div role="group" aria-label={t('Filter banks')} className="mt-5 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(active ? '' : filter.id)}
                className={`inline-flex min-h-touch items-center gap-2 whitespace-nowrap rounded-pill border px-4 text-sm tracking-[-0.02em] transition-colors duration-300 ease-gsd ${
                  active
                    ? 'border-ink bg-ink text-on-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-page'
                    : 'border-hairline-strong bg-surface text-ink hover:border-ink hover:bg-ink hover:text-on-ink'
                }`}
              >
                {lang === 'hi' ? filter.labelHi : filter.label}
              </button>
            )
          })}
        </div>

        <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visibleBanks.map((bank) => (
            <li key={bank.id} className="rounded-card border border-hairline bg-page p-5">
              <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                {lang === 'hi' ? bank.nameHi : bank.name}
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-secondary">{t('Account type')}</dt>
                  <dd className="mt-0.5 text-ink">
                    {lang === 'hi' ? bank.accountTypeHi : bank.accountType}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary">{t('Minimum balance')}</dt>
                  <dd className="mt-0.5 text-ink">
                    {lang === 'hi' ? bank.minimumBalanceHi : bank.minimumBalance}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-secondary">{t('Debit card annual fee')}</dt>
                  <dd className="mt-0.5 text-ink">
                    {lang === 'hi' ? bank.debitCardAnnualFeeHi : bank.debitCardAnnualFee}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                <span className="font-medium text-ink">{t('Suits you if')} </span>
                {lang === 'hi' ? bank.goodForHi : bank.goodFor.replace(/^Suits you if\s*/i, '')}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 text-xs text-muted">
                <span>
                  {t('Last verified')}{' '}
                  {formatDate(bank.lastVerified)
                    ? new Date(`${bank.lastVerified}T00:00:00`).toLocaleDateString(dateLocale, {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })
                    : t('Not recorded')}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {bank.sources.map((source) => (
                    <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="link-quiet inline-flex items-center gap-1">
                      {t(source.label)}
                      <ExternalLink aria-hidden="true" className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          {t("Check the bank's official site for current charges.")}
        </p>
      </div>
    </section>
  )
}

export default BankComparison
