
import { Bell, Check, ClipboardList, CloudSun, Leaf, Sprout } from 'lucide-react'
import type { Navigate } from '../App'
import { useFarmFlow, type Language } from '../context/FarmFlowContext'
import { translations } from '../i18n/translations'

const steps = [
  { path: '/register', icon: Sprout },
  { path: '/dashboard', icon: CloudSun },
  { path: '/diagnose', icon: Leaf },
  { path: '/advisory', icon: ClipboardList },
  { path: '/alerts', icon: Bell },
]

const languages: Language[] = ['English', 'Hindi', 'Telugu', 'Marathi']

const languageLabels: Record<Language, string> = {
  English: 'English',
  Hindi: 'हिन्दी',
  Telugu: 'తెలుగు',
  Marathi: 'मराठी',
}

const languageCodes: Record<Language, string> = {
  English: 'en',
  Hindi: 'hi',
  Telugu: 'te',
  Marathi: 'mr',
}

export function WorkflowShell({
  currentPath,
  navigate,
  children,
}: {
  currentPath: string
  navigate: Navigate
  children: React.ReactNode
}) {
  const { farmer, language, setLanguage } = useFarmFlow()

  const t = translations[language]
  const activeIndex = Math.max(
    0,
    steps.findIndex((step) => step.path === currentPath),
  )

  const go = (path: string) => navigate(path)

  const chooseLanguage = (next: Language) => {
    setLanguage(next)
    document.documentElement.lang = languageCodes[next]
  }

  return (
    <div className="flow-app">
      <header className="flow-header">
        <button
          className="flow-brand"
          onClick={() => go('/register')}
          aria-label="Winter Crop Shield home"
        >
          <span className="flow-brand-icon">
            <Sprout size={21} />
          </span>
          <span>
            <strong>Winter Crop Shield</strong>
            <small>{t.tagline}</small>
          </span>
        </button>

        <nav className="desktop-steps" aria-label="Farmer journey steps">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = index === activeIndex
            const isComplete = index < activeIndex
            const translatedStep = t.navigation[index]

            return (
              <button
                key={step.path}
                className={`desktop-step ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''}`}
                onClick={() => go(step.path)}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="step-number">
                  {isComplete ? <Check size={14} /> : index + 1}
                </span>

                <span className="desktop-step-copy">
                  <small>{t.step} {index + 1}</small>
                  <strong>{translatedStep.full}</strong>
                </span>

                <Icon className="desktop-step-icon" size={17} />
              </button>
            )
          })}
        </nav>

        <div className="header-farmer">
          {farmer && (
            <span className="farmer-greeting">
              {t.greeting}, <strong>{farmer.name.split(' ')[0]}</strong>
            </span>
          )}

          <label className="workflow-language">
            <span className="sr-only">{t.preferredLanguage}</span>
            <select
              value={language}
              onChange={(event) =>
                chooseLanguage(event.target.value as Language)
              }
              aria-label={t.preferredLanguage}
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {languageLabels[item]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <div className="mobile-progress" aria-live="polite">
        <span>{t.step} {activeIndex + 1} {t.of} 5</span>
        <strong>{t.navigation[activeIndex].full}</strong>
        <div className="mobile-progress-track">
          <span
            style={{
              width: `${((activeIndex + 1) / steps.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <main className="flow-main" id="main-content">
        {children}
      </main>

      <nav className="mobile-step-nav" aria-label="Farmer journey steps">
        {steps.map((step, index) => {
          const Icon = step.icon
          const isActive = index === activeIndex

          return (
            <button
              key={step.path}
              onClick={() => go(step.path)}
              className={isActive ? 'active' : ''}
              aria-current={isActive ? 'step' : undefined}
            >
              <Icon size={19} />
              <span>{t.navigation[index].label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
