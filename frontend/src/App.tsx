
import { useCallback, useEffect, useState } from 'react'
import { FarmFlowProvider } from './context/FarmFlowContext'
import { WorkflowShell } from './components/WorkflowShell'
import { LandingPage } from './pages/LandingPage'
import { RegisterPage } from './pages/RegisterPage'
import { DashboardPage } from './pages/DashboardPage'
import { DiagnosePage } from './pages/DiagnosePage'
import { AdvisoryPage } from './pages/AdvisoryPage'
import { AlertsPage } from './pages/AlertsPage'

export type Navigate = (path: string, replace?: boolean) => void

function FlowRoutes() {
  const [path, setPath] = useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname || '/'
  )

  const navigate = useCallback<Navigate>((nextPath, replace = false) => {
    if (typeof window === 'undefined') return
    if (replace) window.history.replaceState(null, '', nextPath)
    else window.history.pushState(null, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname || '/')
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const route = path.replace(/\/$/, '') || '/'

  if (route === '/') {
    return <LandingPage navigate={navigate} />
  }

  const Page = route === '/dashboard' ? DashboardPage
    : route === '/diagnose' ? DiagnosePage
      : route === '/advisory' ? AdvisoryPage
        : route === '/alerts' ? AlertsPage
          : route === '/register' ? RegisterPage
            : null

  if (!Page) {
    navigate('/', true)
    return null
  }

  return (
    <WorkflowShell currentPath={route} navigate={navigate}>
      <Page navigate={navigate} />
    </WorkflowShell>
  )
}

export default function App() {
  return <FarmFlowProvider><FlowRoutes /></FarmFlowProvider>
}
