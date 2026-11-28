import type { ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  AlertTriangle, ArrowLeft, Bell, BookOpen, ChevronRight, Clock, Grid2X2,
  RotateCcw, ShieldCheck, WifiOff,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { ROLE_INFO, SCENARIO_LABELS, type Role, type Scenario } from '../lib/data'
import { CallModal, Chip, Toast } from './ui'

export function roleFromPath(path: string): Role | null {
  if (path.startsWith('/resident')) return 'resident'
  if (path.startsWith('/driver')) return 'driver'
  if (path.startsWith('/dispatch')) return 'dispatcher'
  if (path.startsWith('/owner')) return 'owner'
  if (path.startsWith('/management')) return 'management'
  return null
}

function ConceptBar() {
  const { restart, lastUpdated, scenario } = useDemo()
  const navigate = useNavigate()
  const time = new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return (
    <div className="u-concept-bar no-print">
      <div className="u-wrap flex flex-wrap items-center gap-x-4 gap-y-1.5 py-2 text-[14px]">
        <span className="inline-flex items-center gap-2 font-bold">
          <span className="u-concept-dot" /> Concept: fictional data. Not a live service.
        </span>
        <span className="opacity-80 inline-flex items-center gap-1.5"><Clock size={14} />{scenario === 'weak-connection' ? 'Last updated 2 min ago' : `Updated ${time}`}</span>
        <div className="ml-auto flex items-center gap-4">
          <Link to="/screens" className="u-concept-link inline-flex items-center gap-1.5"><Grid2X2 size={14} /> All screens</Link>
          <Link to="/design" className="u-concept-link inline-flex items-center gap-1.5"><BookOpen size={14} /> Design notes</Link>
          <button className="u-concept-link inline-flex items-center gap-1.5 font-bold" onClick={() => { restart(); navigate('/') }}>
            <RotateCcw size={14} /> Restart demo
          </button>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const { scenario, setScenario } = useDemo()
  const { pathname } = useLocation()
  const role = roleFromPath(pathname)
  return (
    <header className="u-header no-print">
      <div className="u-wrap flex flex-wrap items-center gap-x-5 gap-y-3 py-3.5">
        <Link to="/" className="u-wordmark">ISECOM Transport <span>(concept)</span></Link>
        {role && <Chip tone="grey">{ROLE_INFO[role].title} view · {ROLE_INFO[role].device}</Chip>}
        <div className="ml-auto flex items-center gap-3">
          <label className="flex items-center gap-2 text-[14px] font-semibold">
            <span className="hidden sm:inline">Demo state</span>
            <select
              aria-label="Choose a demo state"
              className="u-select-small"
              value={scenario}
              onChange={(e) => setScenario(e.target.value as Scenario)}
            >
              {(Object.keys(SCENARIO_LABELS) as Scenario[]).map((s) => <option key={s} value={s}>{SCENARIO_LABELS[s]}</option>)}
            </select>
          </label>
          <Link to="/" className="u-text-link inline-flex items-center gap-1.5 text-[14px] font-bold"><ArrowLeft size={16} /> Switch view</Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="u-footer no-print">
      <div className="u-wrap py-7 flex flex-wrap gap-3 justify-between text-[14px] text-[var(--muted)]">
        <span>ISECOM Transport (concept) · Clickable prototype for a discovery meeting</span>
        <span>Plain-language notice: we only collect what a request needs. No other passenger’s details are shown.</span>
      </div>
    </footer>
  )
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ConceptBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CallModal />
      <Toast />
    </div>
  )
}

export function ConnectionBanner() {
  const { scenario } = useDemo()
  if (scenario !== 'weak-connection') return null
  return (
    <div className="u-banner u-banner-red mb-4" role="status">
      <div className="flex gap-3 items-start">
        <WifiOff size={20} className="shrink-0 mt-0.5" />
        <div><div className="font-bold">No connection</div><div className="text-[15px]">No connection. Your request will send when you are back online. Last known state is shown.</div></div>
      </div>
    </div>
  )
}

export function ActiveNoticeStrip() {
  const { notices } = useDemo()
  const active = notices.filter((n) => n.active)
  if (active.length === 0) return null
  return (
    <div className="space-y-3 mb-4">
      {active.map((n) => (
        <Link key={n.id} to="/resident/notices" className="u-banner u-banner-amber block no-underline">
          <div className="flex gap-3 items-start">
            <Bell size={20} className="shrink-0 mt-0.5" />
            <div><div className="font-bold">Service notice · {n.title}</div><div className="text-[15px]">{n.body}</div></div>
            <ChevronRight size={18} className="ml-auto shrink-0 mt-1" />
          </div>
        </Link>
      ))}
    </div>
  )
}

export interface FlowStep { label: string; path: string }

export function PhoneLayout({ title, steps, current, notes, children, wide = false }: {
  title: string; steps: FlowStep[]; current: number; notes: ReactNode; children: ReactNode; wide?: boolean
}) {
  return (
    <div className="u-wrap py-8 sm:py-10">
      <div className={`mx-auto grid gap-8 items-start ${wide ? 'max-w-[1180px] lg:grid-cols-[220px_minmax(0,1fr)_250px]' : 'max-w-[1100px] lg:grid-cols-[210px_minmax(0,430px)_240px] justify-center'}`}>
        <aside className="hidden lg:block no-print">
          <div className="sticky top-6">
            <div className="u-label mb-3">This flow</div>
            <ol className="space-y-1">
              {steps.map((s, i) => (
                <li key={s.path + i}>
                  <Link to={s.path} className={`u-flow-link ${i === current ? 'is-active' : ''}`}>
                    <span className="u-flow-num">{i + 1}</span>{s.label}
                  </Link>
                </li>
              ))}
            </ol>
            <div className="u-panel p-4 mt-6 text-[14px] leading-relaxed">
              <div className="font-bold mb-1">One clear action</div>
              Every screen here has one main button. Buttons are at least 48 px tall for use outdoors, one-handed.
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="hidden lg:flex items-center justify-between mb-3 no-print">
            <span className="u-label">Phone view · 390 px</span>
            <span className="text-[13px] text-[var(--muted)]">{title}</span>
          </div>
          <div className="u-phone">
            <div className="u-phone-status no-print"><span>9:41</span><span>ISECOM Transport (concept)</span></div>
            <div className="u-phone-body">{children}</div>
          </div>
          <div className="lg:hidden mt-6 no-print">{notes}</div>
        </div>

        <aside className="hidden lg:block no-print">
          <div className="sticky top-6">
            <div className="u-label mb-3">What to notice</div>
            {notes}
          </div>
        </aside>
      </div>
    </div>
  )
}

export interface NavItem { label: string; path: string }

export function DashboardLayout({ title, subtitle, nav, aside, children }: {
  title: string; subtitle: string; nav: NavItem[]; aside?: ReactNode; children: ReactNode
}) {
  return (
    <div className="u-wrap py-8 sm:py-10">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <aside className="w-full lg:w-[230px] shrink-0 no-print">
          <div className="lg:sticky lg:top-6">
            <div className="u-label mb-3">Pages in this view</div>
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 lg:overflow-visible" aria-label="Section navigation">
              {nav.map((n) => (
                <NavLink key={n.path} to={n.path} end className={({ isActive }) => `u-nav-link ${isActive ? 'is-active' : ''}`}>{n.label}</NavLink>
              ))}
            </nav>
            {aside && <div className="mt-6 hidden lg:block">{aside}</div>}
          </div>
        </aside>
        <div className="w-full min-w-0 flex-1">
          <div className="mb-6">
            <div className="u-label mb-2">Concept screen</div>
            <h1 className="u-serif u-red text-[34px] sm:text-[42px] leading-[1.1] font-semibold">{title}</h1>
            <p className="text-[16px] text-[var(--muted)] mt-2 max-w-[720px]">{subtitle}</p>
          </div>
          {aside && <div className="lg:hidden mb-5">{aside}</div>}
          {children}
        </div>
      </div>
    </div>
  )
}

export function OwnerAside() {
  return (
    <div className="u-panel p-4">
      <div className="flex items-center gap-2 font-bold text-[15px] text-[var(--blue-dark)]"><ShieldCheck size={18} /> Only you can see this.</div>
      <p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">These are your vehicles only. No other owner’s data appears here, and no money information is shown.</p>
    </div>
  )
}

export function ManagementAside() {
  return (
    <div className="u-panel p-4">
      <div className="flex items-center gap-2 font-bold text-[15px] text-[var(--blue-dark)]"><ShieldCheck size={18} /> Service-level only</div>
      <p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">No owner fleet data is shown here. ISECOM management keeps control of zones, pickup points and notices.</p>
    </div>
  )
}

export function DispatchAside() {
  const { lastUpdated, scenario } = useDemo()
  const time = new Date(lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  return (
    <div className="u-panel p-4">
      <div className="flex items-center gap-2 font-bold text-[15px]"><Clock size={18} /> {scenario === 'weak-connection' ? 'Last updated 2 min ago' : `Last updated ${time}`}</div>
      <p className="text-[14px] text-[var(--muted)] mt-2 leading-relaxed">On a weak connection the last known state stays on screen. Phone calls and walk-ups can still be entered by hand.</p>
      <div className="mt-3 flex items-center gap-2 text-[14px] font-semibold text-[var(--amber)]"><AlertTriangle size={16} /> Longest wait first</div>
    </div>
  )
}
