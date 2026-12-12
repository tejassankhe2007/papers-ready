import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileWarning,
  Gauge,
  ListChecks,
  Lock,
  Printer,
  Search,
  Share2,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

const problemKeys = [
  'about.problem1',
  'about.problem2',
  'about.problem3',
  'about.problem4',
  'about.problem5',
]

const solutions = [
  {
    icon: ClipboardList,
    titleKey: 'about.solution1Title',
    textKey: 'about.solution1Text',
  },
  {
    icon: Search,
    titleKey: 'about.solution2Title',
    textKey: 'about.solution2Text',
  },
  {
    icon: AlertTriangle,
    titleKey: 'about.solution3Title',
    textKey: 'about.solution3Text',
  },
  {
    icon: ExternalLink,
    titleKey: 'about.solution4Title',
    textKey: 'about.solution4Text',
  },
  {
    icon: Gauge,
    titleKey: 'about.solution5Title',
    textKey: 'about.solution5Text',
  },
  {
    icon: Share2,
    titleKey: 'about.solution6Title',
    textKey: 'about.solution6Text',
  },
  {
    icon: Printer,
    titleKey: 'about.solution7Title',
    textKey: 'about.solution7Text',
  },
]

const steps = [
  {
    icon: ClipboardList,
    titleKey: 'home.step1Title',
    textKey: 'home.step1Text',
  },
  {
    icon: ListChecks,
    titleKey: 'home.step2Title',
    textKey: 'home.step2Text',
  },
  {
    icon: CheckCircle2,
    titleKey: 'home.step3Title',
    textKey: 'home.step3Text',
  },
]

function About() {
  const { t } = useLanguage()

  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page max-w-3xl py-10 sm:py-14">
          <h1 className="font-display text-3xl font-bold leading-tight text-primary sm:text-4xl">
            {t('about.title')}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {t('about.body')}
          </p>
          <Link to="/" className="btn-primary mt-6">
            {t('about.cta')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="container-page max-w-3xl py-10 sm:py-12">
        <section aria-labelledby="about-purpose-heading">
          <h2
            id="about-purpose-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.purposeHeading')}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t('about.purposeBody')}
          </p>
        </section>

        <section className="mt-10" aria-labelledby="about-problem-heading">
          <h2
            id="about-problem-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.problemHeading')}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t('about.problemIntro')}
          </p>
          <ul className="mt-4 space-y-3">
            {problemKeys.map((key) => (
              <li
                key={key}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <FileWarning
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-risk"
                />
                <span className="text-sm leading-relaxed text-slate-700">
                  {t(key)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="about-solution-heading">
          <h2
            id="about-solution-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.solutionHeading')}
          </h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t('about.solutionIntro')}
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {solutions.map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.titleKey}
                  className="card transition-shadow hover:shadow-md motion-reduce:transition-none"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-light text-primary">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-semibold text-slate-900">
                    {t(item.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {t(item.textKey)}
                  </p>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="about-how-heading">
          <h2
            id="about-how-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('home.howHeading')}
          </h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.titleKey} className="card">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-white"
                    >
                      {index + 1}
                    </span>
                    <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-3 font-semibold text-slate-900">
                    {t(step.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {t(step.textKey)}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="mt-10" aria-labelledby="about-sources-heading">
          <h2
            id="about-sources-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.sourcesHeading')}
          </h2>
          <div className="card mt-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-success"
              />
              <div className="min-w-0">
                <p className="text-sm leading-relaxed text-slate-700">
                  {t('about.sourcesBody')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {t('about.verifiedBody')}
                </p>
              </div>
            </div>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-relaxed text-amber-900">
              {t('about.checkOfficial')}
            </p>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="about-privacy-heading">
          <h2
            id="about-privacy-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.privacyHeading')}
          </h2>
          <div className="card mt-4">
            <div className="flex items-start gap-3">
              <Lock
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-primary"
              />
              <div className="min-w-0">
                <p className="font-semibold leading-relaxed text-slate-900">
                  {t('about.privacyBody')}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t('about.privacyExtra')}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="about-disclaimer-heading">
          <h2
            id="about-disclaimer-heading"
            className="font-display text-2xl font-bold text-primary"
          >
            {t('about.disclaimerHeading')}
          </h2>
          <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
            {t('trust.disclaimer')}
          </p>
        </section>

        <div className="mt-10 border-t border-slate-200 pt-6">
          <Link to="/" className="btn-primary">
            {t('about.cta')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  )
}

export default About
