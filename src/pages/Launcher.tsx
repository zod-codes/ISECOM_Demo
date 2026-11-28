import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight, Bus, CheckCircle2, ClipboardList, LayoutDashboard, MapPin,
  RotateCcw, ShieldCheck, Smartphone, Users,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { ROLE_INFO, SCREEN_INVENTORY, type Role } from '../lib/data'
import { Button, Card, Chip, Eyebrow, Panel, RuleLine } from '../components/ui'

const roles: { role: Role; path: string; icon: typeof Bus; number: string }[] = [
  { role: 'resident', path: '/resident', icon: Smartphone, number: 'Flow A' },
  { role: 'driver', path: '/driver', icon: Bus, number: 'Flow B' },
  { role: 'dispatcher', path: '/dispatch', icon: ClipboardList, number: 'Flow C' },
  { role: 'owner', path: '/owner', icon: LayoutDashboard, number: 'Flow D' },
  { role: 'management', path: '/management', icon: Users, number: 'Flow E' },
]

export default function Launcher() {
  const { setRole, restart } = useDemo()
  const navigate = useNavigate()
  const open = (role: Role, path: string) => { setRole(role); navigate(path) }

  return (
    <div className="u-wrap py-10 sm:py-14">
      <div className="u-banner u-banner-blue mb-9 flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-3 items-center">
          <ShieldCheck size={22} />
          <div><span className="font-bold">Concept: fictional data.</span> Not a live service. No sign-in is needed.</div>
        </div>
        <Button variant="secondary" onClick={() => restart()}><RotateCcw size={17} /> Restart demo</Button>
      </div>

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
        <div>
          <Eyebrow>Stage 1 · Clickable concept prototype · 21 November 2026</Eyebrow>
          <h1 className="u-serif u-red text-[46px] sm:text-[64px] leading-[1.03] font-semibold mt-4 tracking-[-0.02em]">
            See the concept as
          </h1>
          <p className="text-[19px] leading-relaxed mt-5 max-w-[560px]">
            A community transport service for OPIC Isheri ISECOM. Choose a view below to walk through a real flow on a phone or a laptop. Everything on screen is fictional.
          </p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Link to="/screens" className="u-btn u-btn-primary u-btn-lg"><MapPin size={19} /> See all 17 screens</Link>
            <Link to="/design" className="u-btn u-btn-secondary u-btn-lg"><ArrowRight size={19} /> Read the design notes</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip tone="grey" icon={<CheckCircle2 size={15} />}>11 must-have screens</Chip>
            <Chip tone="grey" icon={<CheckCircle2 size={15} />}>4 should-have</Chip>
            <Chip tone="grey" icon={<CheckCircle2 size={15} />}>2 could-have</Chip>
            <Chip tone="blue" icon={<ShieldCheck size={15} />}>Light mode only</Chip>
          </div>
        </div>

        <div className="relative">
          <div className="u-hero-photo">
            <img src="/images/community-bus.jpg" alt="Illustrative blue bus, not an ISECOM vehicle" />
            <div className="u-hero-photo-overlay" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="text-[13px] font-bold tracking-wide uppercase opacity-90">The vehicles already exist</div>
              <div className="u-serif text-[26px] leading-tight mt-1">The missing piece is a way to connect them to the people waiting.</div>
            </div>
          </div>
          <div className="mt-3 bg-white border border-[var(--line)] rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div><div className="text-[13px] text-[var(--muted)] font-semibold">Fictional fleet in this demo</div><div className="text-[20px] font-bold">8 vehicle records</div></div>
            <span className="text-[13px] text-[var(--muted)]">Illustrative photo · not an ISECOM vehicle</span>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <Eyebrow>The demo launcher</Eyebrow>
            <h2 className="u-serif text-[32px] font-semibold mt-1">Choose a view</h2>
          </div>
          <p className="text-[15px] text-[var(--muted)] max-w-[430px]">Each view opens at its natural starting point. Use “Switch view” at the top to come back here.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {roles.map(({ role, path, icon: Icon, number }) => (
            <button key={role} onClick={() => open(role, path)} className="u-role-card text-left">
              <div className="flex items-start justify-between">
                <span className="u-role-icon"><Icon size={24} /></span>
                <span className="u-label">{number}</span>
              </div>
              <div className="u-serif text-[26px] font-semibold mt-5">{ROLE_INFO[role].title}</div>
              <p className="text-[16px] text-[var(--muted)] mt-2 leading-relaxed flex-1">{ROLE_INFO[role].blurb}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-[var(--line)]">
                <Chip tone="grey">{ROLE_INFO[role].device}</Chip>
                <span className="inline-flex items-center gap-1.5 font-bold text-[15px] text-[var(--blue-dark)">Open view <ArrowRight size={17} /></span>
              </div>
            </button>
          ))}
          <Card className="p-6 flex flex-col justify-between bg-[var(--panel)]">
            <div>
              <Eyebrow>Behind the prototype</Eyebrow>
              <h3 className="u-serif text-[25px] font-semibold mt-3">Notes for the meeting</h3>
              <p className="text-[16px] text-[var(--muted)] mt-2 leading-relaxed">Flow diagrams, palette rationale, component sheet, microcopy table and handoff notes.</p>
            </div>
            <Link to="/design" className="u-text-link font-bold inline-flex items-center gap-2 mt-6">Open design notes <ArrowRight size={17} /></Link>
          </Card>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 mt-14">
        <Panel className="p-7">
          <Eyebrow>What the concept respects</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-5">Rules, shown plainly</h2>
          <div className="space-y-3">
            <RuleLine>A request stays “Requested” until an authorised driver or dispatcher accepts it.</RuleLine>
            <RuleLine>No fares, prices, payments, wallets or money amounts anywhere.</RuleLine>
            <RuleLine>Okadas appear only in vehicle records and permission rules, never as a request option.</RuleLine>
            <RuleLine>Every resident screen offers “Call the dispatcher”.</RuleLine>
            <RuleLine>Owners see only their own vehicles. Management sees service-level summaries only.</RuleLine>
            <RuleLine>Status is honest: “Still looking” and “No vehicle available” are real states.</RuleLine>
          </div>
        </Panel>
        <Panel className="p-7">
          <Eyebrow>Before design starts</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-5">Assumptions and questions</h2>
          <p className="text-[16px] leading-relaxed">There is no official logo or colour guide yet, so this prototype uses a plain placeholder wordmark and a restrained palette. Real estate names, pickup points and zones will come after discovery. The owner views are working assumptions.</p>
          <div className="mt-5 space-y-2 text-[15px]">
            <div className="flex gap-2"><span className="font-bold text-[var(--red)]">Q1</span><span>Is there an official colour guide, and should dashboards have a tablet layout?</span></div>
            <div className="flex gap-2"><span className="font-bold text-[var(--red)]">Q2</span><span>Who publishes notices, and who approves a new pickup point?</span></div>
            <div className="flex gap-2"><span className="font-bold text-[var(--red)]">Q3</span><span>Will you host the prototype, or should we?</span></div>
          </div>
          <Link to="/design/notes" className="u-text-link font-bold inline-flex items-center gap-2 mt-6">Read the full note <ArrowRight size={17} /></Link>
        </Panel>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-7">
        <p className="text-[15px] text-[var(--muted)] max-w-[620px]">Prepared for a discovery meeting with the Estate Manager and two fleet owners. ISECOM management and the fleet owners keep control of vehicles, drivers, dispatch policy, fares and money.</p>
        <Link to="/screens" className="u-text-link font-bold inline-flex items-center gap-2">Screen inventory ({SCREEN_INVENTORY.length} screens) <ArrowRight size={17} /></Link>
      </div>
    </div>
  )
}
