import { BrowserRouter, Navigate, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router'
import { AppProvider, useApp } from './state'
import { Loading, Logo } from './components/ui'
import { firebaseConfigured, setGuest } from './lib/data'
import { Login } from './pages/Login'
import { Home } from './pages/Home'
import { Exam, Mocks } from './pages/Exam'
import { Practice, PracticeExam, PracticeIndex, PracticeKind } from './pages/Practice'
import { Mock } from './pages/Mock'
import { Results } from './pages/Results'
import { Dashboard } from './pages/Dashboard'
import { lazy, Suspense } from 'react'

// Dev only: import.meta.env.DEV is false in `vite build`, so the page and its route are dropped from production.
const AdminReview = import.meta.env.DEV ? lazy(() => import('./pages/AdminReview')) : null

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          {AdminReview && <Route path="/admin/review" element={<Suspense><AdminReview /></Suspense>} />}
          <Route element={<Gate />}>
            <Route path="/mock/:exam/:year" element={<Mock />} />
            <Route element={<Shell />}>
              <Route index element={<Home />} />
              <Route path="/exam/:id" element={<Exam />} />
              <Route path="/practice" element={<PracticeIndex />} />
              <Route path="/practice/:exam" element={<PracticeExam />} />
              <Route path="/practice/:exam/pyq" element={<PracticeKind kind="pyq" />} />
              <Route path="/practice/:exam/bank" element={<PracticeKind kind="bank" />} />
              <Route path="/practice/:exam/pyq/s/:section" element={<Practice kind="pyq" />} />
              <Route path="/practice/:exam/bank/s/:section" element={<Practice kind="bank" />} />
              <Route path="/practice/:exam/s/:section" element={<Practice />} />
              <Route path="/practice/:subject/:chapter" element={<Practice />} />
              <Route path="/mocks" element={<Mocks />} />
              <Route path="/result/:sid" element={<Results />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

function Gate() {
  const { user, data, index, error } = useApp()
  if (error) return <div className="app-body"><p className="err">{error}</p></div>
  if (user === null) return <Navigate to="/login" replace />
  if (!user || !data || !index) return <Loading />
  return <Outlet />
}

function toggleTheme() {
  const r = document.documentElement
  const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  r.dataset.theme = dark ? 'light' : 'dark'
  try { localStorage.setItem('qb-theme', r.dataset.theme) } catch {}
}
try { const t = localStorage.getItem('qb-theme'); if (t) document.documentElement.dataset.theme = t } catch {}

function Shell() {
  const { user, be } = useApp()
  const nav = useNavigate()
  const initials = (user?.name ?? '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
  return (
    <>
      <header className="app-top">
        <NavLink to="/" className="brand"><Logo /><span className="brand-name">Question Bank</span></NavLink>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/practice">Practice</NavLink>
          <NavLink to="/mocks">Mock tests</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
        <button className="themebtn" onClick={toggleTheme} aria-label="Toggle theme">◐</button>
        {user?.local
          ? <span className="avatar" title="Local mode: progress is stored in this browser only">{initials}</span>
          : <button className="avatar" title={`Signed in as ${user?.email ?? user?.name}. Click to sign out.`} onClick={() => be?.signOut().then(() => nav('/login'))}>{initials}</button>}
      </header>
      {user?.local && (firebaseConfigured
        ? <div className="localbar">Guest mode — progress is saved in this browser only. <button className="linkbtn" style={{ margin: 0 }} onClick={() => setGuest(false)}>Sign in to sync it across devices</button></div>
        : <div className="localbar">Local mode — Firebase isn't configured, so progress is saved in this browser only. See README to enable accounts.</div>)}
      <main className="app-body"><Outlet /></main>
    </>
  )
}
