import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle, ArrowRight, BookOpen, Check, ChevronRight, ClipboardList, Copy,
  Download, FileText, GitBranch, Image, Info, Layers, MessageSquareText,
  Palette, Printer, ShieldCheck, Type,
} from 'lucide-react'
import { MICROCOPY, PALETTE, SCREEN_INVENTORY } from '../lib/data'
import { useDemo } from '../lib/demo'
import { Banner, Button, Card, Chip, EmptyState, Eyebrow, Field, Panel, StatusChip, SubHeading, TextInput, Toggle } from '../components/ui'

const subPages = [
  { path: '/design/notes', title: 'Assumptions, questions and palette', desc: 'What we assumed, the consolidated questions, and the timeline answer.', icon: BookOpen },
  { path: '/design/flows', title: 'Flow diagrams A to E', desc: 'Five simple step diagrams, with the edge cases beside each one.', icon: GitBranch },
  { path: '/design/style', title: 'Style and component sheet', desc: 'Colours, type, buttons, status chips, cards, fields, empty and error states.', icon: Layers },
  { path: '/design/microcopy', title: 'Microcopy table', desc: 'Every wording used, including error and empty states.', icon: MessageSquareText },
  { path: '/design/handoff', title: 'Developer handoff notes', desc: 'States, edge cases, interaction notes and the route map.', icon: ClipboardList },
  { path: '/design/exports', title: 'Hero screen exports', desc: 'PNG and PDF exports of the three hero screens for the proposal.', icon: Image },
]

function DesignHeading({ kicker, title, intro }: { kicker: string; title: string; intro: string }) {
  return (
    <div className="mb-8">
      <Eyebrow>{kicker}</Eyebrow>
      <h1 className="u-serif u-red text-[40px] sm:text-[52px] font-semibold mt-2 leading-[1.08]">{title}</h1>
      <p className="text-[17px] text-[var(--muted)] mt-3 max-w-[780px] leading-relaxed">{intro}</p>
      <div className="flex flex-wrap gap-2 mt-5 no-print">
        <Link to="/design" className="u-mini-chip">Overview</Link>
        {subPages.map((p) => <Link key={p.path} to={p.path} className="u-mini-chip">{p.title.split(',')[0].split(' A')[0]}</Link>)}
      </div>
    </div>
  )
}

export function DesignOverview() {
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverables 1, 2, 5, 6, 7 and 8" title="Design notes and handoff" intro="The written material behind the clickable prototype. It is kept in the same light, plain-English style so it can be read on a phone during the meeting." />

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6">
        <Card className="p-7">
          <div className="flex items-center gap-2"><Palette size={21} className="text-[var(--red)]" /><SubHeading>One restrained palette, explained</SubHeading></div>
          <p className="text-[16px] leading-relaxed mt-3">There is no official ISECOM colour guide, so the palette borrows from what already exists: the blue vehicles with white lettering, and the deep red headings with light grey panels in the proposal documents. Blue carries actions and the route. Deep red is kept for section headings and urgent notices, never for ordinary text. Warm paper and light grey keep pages calm and readable in bright sun.</p>
          <div className="grid sm:grid-cols-2 gap-3 mt-6">
            {PALETTE.map((p) => (
              <div key={p.name} className="flex items-center gap-3 p-3 border border-[var(--line)] rounded-xl">
                <span className="w-11 h-11 rounded-lg border border-black/10 shrink-0" style={{ background: p.hex }} />
                <div className="min-w-0"><div className="font-bold text-[15px]">{p.name}</div><div className="text-[13px] text-[var(--muted)]">{p.hex} · {p.use}</div></div>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2 text-[15px]">
            <div className="flex gap-2"><Check size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> Status colours are always paired with an icon and a word. Colour is never the only signal.</div>
            <div className="flex gap-2"><Check size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> Body text is at least 16 px, buttons at least 48 px, and focus states are clearly outlined.</div>
            <div className="flex gap-2"><Check size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> Light mode only, few images, SVG icons and minimal animation for weak data.</div>
          </div>
        </Card>

        <div className="space-y-5">
          <Panel className="p-6">
            <div className="flex items-center gap-2 font-bold text-[16px]"><Type size={19} className="text-[var(--blue)]" /> Type and voice</div>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">A warm serif for short headings, and a clear humanist sans for everything a person must act on. Wording is plain, warm, respectful Nigerian English in sentence case. We say “request”, never “book”.</p>
            <div className="mt-4"><div className="u-serif text-[30px] font-semibold">Requested. We are finding a driver.</div><div className="text-[16px] mt-2">Body text at 16 px · strong contrast for outdoor light</div></div>
          </Panel>
          <Panel className="p-6">
            <div className="flex items-center gap-2 font-bold text-[16px]"><ShieldCheck size={19} className="text-[var(--blue)]" /> What we did not design</div>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">No fares, prices, payments, wallets, fees or money amounts. No earnings, remittance or payout screens. No ratings, courier or delivery, surge pricing, or expansion to other estates. No ISECOM logo: only the plain placeholder wordmark “ISECOM Transport (concept)”.</p>
          </Panel>
          <Panel className="p-6">
            <div className="flex items-center gap-2 font-bold text-[16px]"><Info size={19} className="text-[var(--blue)]" /> A note on the sample data</div>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">The brief lists six vehicle records but the owner insight refers to eight vehicles. Two extra fictional records, Bus 07 and Keke 08, were added so the “3 of 8 vehicles” insight is consistent. All six records from the brief appear unchanged.</p>
          </Panel>
        </div>
      </div>

      <div className="mt-10">
        <Eyebrow>The written deliverables</Eyebrow>
        <h2 className="u-serif text-[32px] font-semibold mt-2 mb-5">Open a page</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subPages.map(({ path, title, desc, icon: Icon }) => (
            <Link key={path} to={path} className="u-role-card block no-underline">
              <span className="u-role-icon"><Icon size={23} /></span>
              <div className="u-serif text-[24px] font-semibold mt-5">{title}</div>
              <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed flex-1">{desc}</p>
              <span className="inline-flex items-center gap-1.5 font-bold text-[15px] text-[var(--blue-dark)] mt-5">Open <ArrowRight size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DesignNotes() {
  const assumptions = [
    'There is no official ISECOM logo or colour guide. A plain placeholder wordmark and the palette on the overview page are used until discovery.',
    'Real estate names, pickup points and zones will come after discovery. The six fictional pickup points from the brief are used.',
    'The owner views are working assumptions and will change after the owners are met.',
    'SMS codes for residents and PINs for drivers are concepts only. In the prototype the code and PIN are 1234.',
    'About 40 vehicles exist by working estimate. The prototype shows eight fictional vehicle records so the sample insights stay consistent.',
    'No live vehicle data exists, so no arrival time is ever promised. The app says “The driver is on the way.”',
    'The technology provider supplies the digital layer only. ISECOM management and fleet owners keep control of vehicles, drivers, dispatch policy, fares and money.',
  ]
  const questions = [
    'Is there an official ISECOM logo or colour guide, and are there brand rules for the wordmark?',
    'What are the real estate names, pickup points and service zones, and who approves a new pickup point?',
    'Should the dashboards also have a tablet layout, and which device will each owner actually use?',
    'Who is allowed to publish a notice, and who approves extended hours?',
    'How should a request be handled when two dispatchers act on it at the same time?',
    'Will you host the prototype, or should we, and should the link be private or unlisted?',
    'What is the earliest date the proposal is printed, so the QR code can point to a finished prototype?',
  ]
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 1" title="Assumptions and questions" intro="A short, consolidated note for the kickoff call. Questions are grouped here rather than sent one by one." />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-7">
          <Eyebrow>Working assumptions</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-4">What we took as true</h2>
          <ol className="space-y-3">
            {assumptions.map((a, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed"><span className="u-num shrink-0">{i + 1}</span><span>{a}</span></li>
            ))}
          </ol>
        </Card>
        <Card className="p-7">
          <Eyebrow>Open questions</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-4">To settle at kickoff</h2>
          <ol className="space-y-3">
            {questions.map((q, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed"><span className="u-num shrink-0">{i + 1}</span><span>{q}</span></li>
            ))}
          </ol>
          <Banner tone="blue" icon={<Info size={19} />}>Please send consolidated questions rather than many small ones. These are grouped for one reply.</Banner>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 mt-6">
        <Card className="p-7">
          <Eyebrow>Section 12 · timeline</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-4">What is realistic</h2>
          <p className="text-[16px] leading-relaxed">Eight working days from kickoff is realistic for Stage 1, provided the kickoff answers arrive on day 0 and feedback is consolidated into one message per review. The clickable prototype can be QR-ready on day 7, with day 8 kept for final review, handoff and exports.</p>
          <div className="mt-5 space-y-2">
            {[
              ['Days 1–2', 'Flow diagrams and low-fidelity wireframes for the must-have screens, then first review.'],
              ['Days 3–5', 'High-fidelity screens, component sheet and clickable prototype.'],
              ['Day 6', 'Review round 1, with consolidated feedback.'],
              ['Day 7', 'Revisions, demo launcher and microcopy finalised. QR-ready link.'],
              ['Day 8', 'Final review, handoff and PNG / PDF exports.'],
            ].map(([d, t]) => (
              <div key={d} className="flex gap-4 py-2.5 border-b border-[var(--line)] last:border-0 text-[15px]"><span className="font-bold text-[var(--blue-dark)] w-[86px] shrink-0">{d}</span><span>{t}</span></div>
            ))}
          </div>
          <p className="text-[15px] text-[var(--muted)] mt-4">Risk to flag: if real pickup points or brand rules arrive late, the prototype keeps the fictional set and the palette is swapped later. Usability testing and front-end development are not in this stage.</p>
        </Card>
        <div className="space-y-5">
          <Panel className="p-6">
            <Eyebrow>Scope boundaries</Eyebrow>
            <h2 className="u-serif text-[26px] font-semibold mt-2">Not in this stage</h2>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Usability testing, a full design system, further flows and front-end development come after discovery. Courier or delivery, payments, ratings, surge pricing and expansion to other estates are out of scope and are not hinted at anywhere.</p>
          </Panel>
          <Panel className="p-6">
            <Eyebrow>Access and ownership</Eyebrow>
            <h2 className="u-serif text-[26px] font-semibold mt-2">Private by default</h2>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">The brief is marked confidential. This prototype uses fictional data and a placeholder wordmark, and is intended for a private or unlisted link only. On payment, all design work, source files and assets belong to the client.</p>
          </Panel>
          <Link to="/design/flows" className="u-btn u-btn-primary">See the flow diagrams <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div>
  )
}

interface FlowStepItem { label: string; path?: string }
function FlowDiagram({ id, title, goal, steps, edges }: { id: string; title: string; goal: string; steps: FlowStepItem[]; edges: string[] }) {
  return (
    <Card className="p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><Chip tone="blue">Flow {id}</Chip><h2 className="u-serif text-[28px] font-semibold mt-3">{title}</h2></div>
        <p className="text-[15px] text-[var(--muted)] max-w-[330px]"><strong>Goal:</strong> {goal}</p>
      </div>
      <div className="flex flex-wrap items-stretch gap-2 mt-6">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            {s.path ? (
              <Link to={s.path} className="u-flow-node">{s.label}<ChevronRight size={15} /></Link>
            ) : (
              <span className="u-flow-node is-static">{s.label}</span>
            )}
            {i < steps.length - 1 && <ArrowRight size={18} className="text-[var(--blue)] shrink-0" />}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-5 border-t border-[var(--line)]">
        <div className="u-label mb-3">States and edge cases</div>
        <div className="flex flex-wrap gap-2">{edges.map((e) => <span key={e} className="u-edge-chip">{e}</span>)}</div>
      </div>
    </Card>
  )
}

export function DesignFlows() {
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 2" title="Flow diagrams A to E" intro="Simple step chains, not technical diagrams. Blue nodes open the matching screen. Edge cases sit under each flow." />
      <div className="space-y-5">
        <FlowDiagram id="A" title="A resident requests a ride" goal="Get a bus or keke to a pickup point with the least effort and honest status." steps={[
          { label: 'Start screen', path: '/resident' }, { label: 'Vehicle and pickup', path: '/resident/request' },
          { label: 'Destination and review', path: '/resident/review' }, { label: 'First-use check', path: '/resident/verify' },
          { label: 'Requested', path: '/resident/status' }, { label: 'Accepted and on the way', path: '/resident/status/accepted' },
          { label: 'On board, completed', path: '/resident/status' },
        ]} edges={['Still looking', 'No vehicle available', 'Cancelling before and after acceptance', 'No connection', 'Outside hours', 'Extended hours', 'Invalid estate combination', 'Flood notice', 'Resident without a smartphone', 'Service notice']} />
        <FlowDiagram id="B" title="A driver receives and completes trips" goal="Accept requests safely and quickly, and keep a simple personal record." steps={[
          { label: 'Sign in with PIN', path: '/driver' }, { label: 'Choose vehicle, go online', path: '/driver' },
          { label: 'Incoming request', path: '/driver/requests' }, { label: 'Accept with one tap', path: '/driver/requests' },
          { label: 'Arrived, on board, completed', path: '/driver/trip' }, { label: 'My day', path: '/driver/day' },
        ]} edges={['Request expires or is taken', 'Weak network and queued actions', 'Offline mid-shift', 'Ending a shift with an active trip', 'Not approved for the vehicle', 'Shared pickup suggestion', 'Privacy copy']} />
        <FlowDiagram id="C" title="A dispatcher manages the queue" goal="See every waiting request and every available vehicle at once, and act quickly." steps={[
          { label: 'Waiting queue, longest first', path: '/dispatch' }, { label: 'Vehicle panel', path: '/dispatch' },
          { label: 'Assign or leave for drivers', path: '/dispatch' }, { label: 'Create request for a caller', path: '/dispatch/create' },
          { label: 'Handle exceptions', path: '/dispatch' }, { label: 'Publish a notice', path: '/dispatch/notices' },
        ]} edges={['Two dispatchers on one request', 'Request sits unanswered', 'Poor connection and last updated', 'No response', 'Cancellation', 'Vehicle breakdown', 'Compatible shared requests']} />
        <FlowDiagram id="D" title="A fleet owner reviews the fleet" goal="Replace guesswork with a clear picture, and keep control." steps={[
          { label: 'Fleet today', path: '/owner' }, { label: 'Vehicle list', path: '/owner/vehicles' },
          { label: 'Vehicle detail and log', path: '/owner/vehicles/bus-04' }, { label: 'Insights', path: '/owner/insights' },
          { label: 'Monthly report', path: '/owner/report' }, { label: 'Control: drivers and zones', path: '/owner/control' },
        ]} edges={['Building your baseline empty state', 'Only you can see this', 'Data behind each insight', 'Service reminder', 'No other owner’s data', 'No money information']} />
        <FlowDiagram id="E" title="ISECOM management sees the service" goal="Give management evidence without exposing any owner’s fleet data." steps={[
          { label: 'Service summary', path: '/management' }, { label: 'Busy times heat grid', path: '/management' },
          { label: 'Reference data', path: '/management/reference' }, { label: 'Approve pickup points', path: '/management/reference' },
          { label: 'Notices', path: '/management/notices' }, { label: 'Monthly report', path: '/management/reports' },
        ]} edges={['Service-level summaries only', 'No owner fleet data', 'Placeholder wordmark', 'Fictional pickup points', 'Downloadable report']} />
      </div>
    </div>
  )
}

export function DesignStyle() {
  const [checked, setChecked] = useState(true)
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 5" title="Style and component sheet" intro="Live components from the prototype. Everything below is the same component used on the screens, so the sheet stays honest." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-6">
          <Eyebrow>Colours</Eyebrow><SubHeading className="mt-1">Restrained, borrowed from what exists</SubHeading>
          <div className="grid grid-cols-2 gap-2 mt-4">{PALETTE.map((p) => (
            <div key={p.name} className="flex items-center gap-2 p-2.5 border border-[var(--line)] rounded-lg">
              <span className="w-9 h-9 rounded-md border border-black/10 shrink-0" style={{ background: p.hex }} />
              <div className="min-w-0"><div className="text-[14px] font-bold">{p.name}</div><div className="text-[12px] text-[var(--muted)]">{p.hex}</div></div>
            </div>
          ))}</div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Type</Eyebrow><SubHeading className="mt-1">Warm headings, clear actions</SubHeading>
          <div className="mt-4 space-y-3">
            <div><div className="u-label">Display · Newsreader</div><div className="u-serif u-red text-[36px] font-semibold leading-tight">Fleet today</div></div>
            <div><div className="u-label">Section · DM Sans</div><div className="text-[20px] font-semibold">Choose a pickup point</div></div>
            <div><div className="u-label">Body · 16 px minimum</div><div className="text-[16px] leading-relaxed">Requested. We are finding a driver.</div></div>
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Buttons</Eyebrow><SubHeading className="mt-1">At least 48 px tall, 56 px for main actions</SubHeading>
          <div className="flex flex-wrap gap-3 mt-4">
            <Button variant="primary">Request a ride</Button>
            <Button variant="secondary">Call the dispatcher</Button>
            <Button variant="quiet">Cancel</Button>
            <Button variant="danger">Yes, cancel</Button>
            <Button variant="dark" size="lg">Main action</Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3"><Button variant="primary" disabled>Disabled</Button><Link to="/resident" className="u-btn u-btn-secondary">Link button</Link></div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Status chips</Eyebrow><SubHeading className="mt-1">A word and an icon with every colour</SubHeading>
          <div className="flex flex-wrap gap-2 mt-4">
            {['requested', 'still-looking', 'no-vehicle', 'accepted', 'arrived', 'on-board', 'completed', 'cancelled', 'free', 'on-trip', 'offline', 'idle', 'long-wait', 'no-connection', 'private'].map((s) => <StatusChip key={s} status={s} />)}
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Cards and panels</Eyebrow><SubHeading className="mt-1">White cards on warm paper, grey panels</SubHeading>
          <div className="mt-4 space-y-3">
            <Card className="p-4"><div className="font-bold">A card</div><div className="text-[15px] text-[var(--muted)]">For one piece of information or one action.</div></Card>
            <Panel className="p-4"><div className="font-bold">A light grey panel</div><div className="text-[15px] text-[var(--muted)]">For grouped details and quiet explanations.</div></Panel>
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Form fields</Eyebrow><SubHeading className="mt-1">Labelled, 48 px tall, numeric keypads</SubHeading>
          <div className="space-y-4 mt-4">
            <Field label="Phone number" htmlFor="style-phone"><TextInput id="style-phone" inputMode="numeric" placeholder="0801 234 5678" /></Field>
            <Field label="Pickup point" htmlFor="style-select"><select id="style-select" className="u-input w-full"><option>Main Gate</option><option>Market Junction</option></select></Field>
            <Toggle checked={checked} onChange={setChecked} label="Happy to share with others going the same way?" description="A familiar yes-or-no pattern." />
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Empty state</Eyebrow><SubHeading className="mt-1">Calm, not alarming</SubHeading>
          <div className="mt-4"><EmptyState title="We are building your baseline" body="Come back after a few days of trips. The charts will fill in quietly." action={<Button variant="secondary">Show sample data</Button>} /></div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Error and offline states</Eyebrow><SubHeading className="mt-1">Plain words and a human way out</SubHeading>
          <div className="space-y-3 mt-4">
            <Banner tone="red" title="This vehicle does not serve that estate" icon={<AlertCircle size={19} />}>This vehicle does not serve that estate. Please choose another option.</Banner>
            <Banner tone="amber" title="No connection" icon={<Info size={19} />}>No connection. Your request will send when you are back online.</Banner>
            <Banner tone="blue" title="Service notice" icon={<Info size={19} />}>Flooding on Church Road. Some pickups are unavailable.</Banner>
          </div>
        </Card>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 no-print">
        <Button variant="secondary" onClick={() => window.print()}><Printer size={18} /> Print this sheet</Button>
        <Link to="/design/microcopy" className="u-btn u-btn-primary">See the microcopy table <ArrowRight size={18} /></Link>
      </div>
    </div>
  )
}

export function DesignMicrocopy() {
  const [query, setQuery] = useState('')
  const { showToast } = useDemo()
  const rows = MICROCOPY.filter((m) => `${m.screen} ${m.situation} ${m.wording}`.toLowerCase().includes(query.toLowerCase()))
  const copy = (text: string) => {
    navigator.clipboard?.writeText(text).then(() => showToast('Wording copied.')).catch(() => showToast('Select the text to copy it.'))
  }
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 6" title="Microcopy table" intro="All wording used in the prototype, including error and empty states. Sentence case, plain English, no jargon and no start-up slang." />
      <div className="flex flex-wrap items-center gap-3 mb-5 no-print">
        <div className="w-full sm:w-[320px]"><TextInput aria-label="Search wording" placeholder="Search wording…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
        <Chip tone="grey">{rows.length} of {MICROCOPY.length} lines</Chip>
        <Button variant="secondary" className="ml-auto" onClick={() => window.print()}><Printer size={18} /> Print table</Button>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="u-table"><thead><tr><th>Screen</th><th>Situation</th><th>Wording</th><th></th></tr></thead>
            <tbody>{rows.map((m, i) => (
              <tr key={i}><td className="font-semibold whitespace-nowrap">{m.screen}</td><td className="whitespace-nowrap text-[var(--muted)]">{m.situation}</td><td className="min-w-[280px]">{m.wording}</td><td><button className="u-icon-btn" aria-label={`Copy: ${m.wording}`} onClick={() => copy(m.wording)}><Copy size={16} /></button></td></tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
      <Panel className="p-6 mt-5">
        <div className="flex items-center gap-2 font-bold"><MessageSquareText size={19} className="text-[var(--blue)]" /> Tone rules</div>
        <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Say “request”, not “book”. Never say “confirmed”. Never promise an arrival time without reliable live data. Keep every status honest, including “Still looking” and “No vehicle available”. Offer “Call the dispatcher” on every resident screen. Use “Only you can see this.” on every owner screen.</p>
      </Panel>
    </div>
  )
}

export function DesignHandoff() {
  const routeGroups = [
    ['Demo and index', [['/', 'Demo launcher'], ['/screens', 'All screens']]],
    ['Resident', [['/resident', 'Start'], ['/resident/request', 'R1'], ['/resident/review', 'R2'], ['/resident/verify', 'First use'], ['/resident/status', 'R3'], ['/resident/status/accepted', 'R4'], ['/resident/notices', 'R5']]],
    ['Driver', [['/driver', 'D1'], ['/driver/requests', 'D2'], ['/driver/trip', 'D3'], ['/driver/day', 'D4']]],
    ['Dispatcher', [['/dispatch', 'DS1'], ['/dispatch/create', 'DS2'], ['/dispatch/notices', 'Publish notice']]],
    ['Owner', [['/owner', 'O1'], ['/owner/vehicles', 'Vehicle list'], ['/owner/vehicles/:id', 'O2'], ['/owner/insights', 'O3'], ['/owner/report', 'O4'], ['/owner/control', 'Control']]],
    ['Management', [['/management', 'M1'], ['/management/reference', 'Reference data'], ['/management/notices', 'Notices'], ['/management/reports', 'Reports']]],
    ['Design notes', [['/design', 'Overview'], ['/design/notes', 'Notes'], ['/design/flows', 'Flows'], ['/design/style', 'Style'], ['/design/microcopy', 'Microcopy'], ['/design/handoff', 'Handoff'], ['/design/exports', 'Exports']]],
  ] as const
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 7" title="Developer handoff notes" intro="States, edge cases and interaction notes for whoever builds the real service after discovery. This prototype is a concept, not a production front end." />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card className="p-6">
          <Eyebrow>Shared state</Eyebrow><SubHeading className="mt-1">One small demo state drives every role</SubHeading>
          <p className="text-[15px] leading-relaxed mt-3 text-[var(--muted)]">A single request object is shared between the resident, driver and dispatcher views. When a driver accepts, the resident sees “Accepted” and the vehicle moves to “On a trip”. When the driver advances the trip, the resident progress list updates. Restart resets all state. The “Demo state” menu switches scenarios without a reload.</p>
          <div className="mt-4 space-y-2 text-[15px]">
            {['Normal day', 'Still looking after a while', 'No vehicle available', 'Outside operating hours', 'No connection', 'Flooding on Church Road', 'Extended hours announced'].map((s) => <div key={s} className="flex gap-2"><Check size={16} className="text-[var(--green)] shrink-0 mt-1" />{s}</div>)}
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>Interaction notes</Eyebrow><SubHeading className="mt-1">What each control does</SubHeading>
          <div className="mt-3 space-y-2 text-[15px] text-[var(--muted)]">
            <p><strong className="text-[var(--ink)]">Vehicle permissions:</strong> only valid options appear. Estate-specific kekes restrict destinations to that estate; an invalid combination shows the error wording and offers a bus.</p>
            <p><strong className="text-[var(--ink)]">First use:</strong> phone number, SMS code 1234 and a short privacy notice. A “Fill demo details” shortcut keeps the meeting moving.</p>
            <p><strong className="text-[var(--ink)]">Sharing:</strong> compatible requests are highlighted for the dispatcher and suggested to the driver without showing other passengers’ details.</p>
            <p><strong className="text-[var(--ink)]">Owner control:</strong> zone and driver toggles update the same records shown on vehicle detail and management reference data. Okada 01 is locked.</p>
            <p><strong className="text-[var(--ink)]">Reports:</strong> print opens the browser print dialogue for a PDF; download produces a plain-text report.</p>
          </div>
        </Card>
        <Card className="p-6">
          <Eyebrow>States to build</Eyebrow><SubHeading className="mt-1">Resident and driver</SubHeading>
          <div className="flex flex-wrap gap-2 mt-4">{['Requested', 'Still looking', 'No vehicle available', 'Accepted', 'Driver arrived', 'On board', 'Completed', 'Cancelled before acceptance', 'Cancelled after acceptance', 'No connection', 'Outside hours', 'Invalid combination', 'Service notice', 'Request taken', 'Request expired', 'Not approved', 'Weak network', 'Offline mid-shift'].map((s) => <span key={s} className="u-edge-chip">{s}</span>)}</div>
        </Card>
        <Card className="p-6">
          <Eyebrow>States to build</Eyebrow><SubHeading className="mt-1">Dashboards</SubHeading>
          <div className="flex flex-wrap gap-2 mt-4">{['Longest wait first', 'Long wait with colour and text', 'Compatible shared requests', 'Two dispatchers on one request', 'Last updated time', 'Poor connection', 'Vehicle breakdown', 'No requests waiting', 'Building your baseline', 'Only you can see this', 'Service-level only', 'Print and download'].map((s) => <span key={s} className="u-edge-chip">{s}</span>)}</div>
        </Card>
        <Card className="p-6 lg:col-span-2">
          <Eyebrow>Accessibility and connectivity</Eyebrow><SubHeading className="mt-1">Built for low-end Android first</SubHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 text-[15px] text-[var(--muted)]">
            <div><strong className="text-[var(--ink)]">From 360 px.</strong> Phone screens fill the width on mobile and sit in a 390 px view on a laptop.</div>
            <div><strong className="text-[var(--ink)]">WCAG 2.1 AA.</strong> Strong contrast, scalable text, visible focus outlines and labelled controls.</div>
            <div><strong className="text-[var(--ink)]">Minimal typing.</strong> Numeric keypads, approved lists, sensible defaults and 48 px targets.</div>
            <div><strong className="text-[var(--ink)]">Weak data.</strong> Light pages, inline SVG, no heavy images, clear offline and last-updated states, and a human fallback.</div>
          </div>
        </Card>
      </div>

      <Card className="p-6 mt-5">
        <Eyebrow>Route map</Eyebrow><SubHeading className="mt-1">Every page in the brief and its address</SubHeading>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {routeGroups.map(([group, items]) => (
            <div key={group}><div className="u-label mb-2">{group}</div>
              <div className="space-y-1">{items.map(([path, label]) => (
                <Link key={path} to={path.replace(':id', 'bus-04')} className="flex justify-between gap-3 text-[14px] py-1.5 border-b border-[var(--line)] u-text-link"><span>{label}</span><span className="text-[var(--muted)] font-mono text-[12px]">{path}</span></Link>
              ))}</div>
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-6 flex flex-wrap gap-3 no-print">
        <Button variant="secondary" onClick={() => window.print()}><Printer size={18} /> Print handoff notes</Button>
        <Link to="/design/exports" className="u-btn u-btn-primary">Hero screen exports <ArrowRight size={18} /></Link>
      </div>
    </div>
  )
}

const heroes = [
  { id: 'R1', title: 'Choose vehicle and pickup point', path: '/resident/request', note: 'The first-time resident flow. Only valid vehicle options, approved pickup points, nearest highlighted, schematic map.', lines: ['Bus · 7 seats · community-wide', 'Keke · 3 seats · estate-specific options', 'Main Gate highlighted as nearest', 'Okadas are not requestable'] },
  { id: 'R4', title: 'Accepted and on the way', path: '/resident/status/accepted', note: 'Honest status after acceptance. Vehicle label, driver first name, a call button and no promised arrival time.', lines: ['A driver has accepted your request.', 'The driver is on the way.', 'Bus 04 · Driver: Musa', 'Call the dispatcher stays visible'] },
  { id: 'O1', title: 'Fleet today', path: '/owner', note: 'The fleet owner’s first screen. Five questions answered in about a minute, with the data behind every insight.', lines: ['5 of 8 vehicles working today', '38 trips completed · 62% seats filled', '14 requests with no vehicle', 'Keke 03 due for routine service'] },
]

function drawHeroPng(hero: typeof heroes[number]) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200; canvas.height = 800
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.fillStyle = '#F7F6F2'; ctx.fillRect(0, 0, 1200, 800)
  ctx.fillStyle = '#17283B'; ctx.fillRect(0, 0, 1200, 12)
  ctx.fillStyle = '#8A2F2B'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('ISECOM TRANSPORT (CONCEPT) · FICTIONAL DATA', 70, 80)
  ctx.fillStyle = '#17283B'; ctx.font = 'bold 58px Georgia, serif'; ctx.fillText(hero.id + '  ' + hero.title, 70, 180)
  ctx.fillStyle = '#5B6875'; ctx.font = '24px sans-serif'
  const words = hero.note.split(' ')
  let line = ''; let y = 245
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > 1060) { ctx.fillText(line, 70, y); y += 36; line = w } else line = test
  }
  ctx.fillText(line, 70, y)
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(70, y + 45, 1060, 400)
  ctx.strokeStyle = '#D9DEE3'; ctx.lineWidth = 2; ctx.strokeRect(70, y + 45, 1060, 400)
  ctx.fillStyle = '#1D5B96'; ctx.fillRect(70, y + 45, 1060, 8)
  ctx.fillStyle = '#17283B'; ctx.font = 'bold 30px sans-serif'; ctx.fillText('What this screen shows', 110, y + 110)
  hero.lines.forEach((l, i) => {
    ctx.fillStyle = '#1D5B96'; ctx.beginPath(); ctx.arc(122, y + 165 + i * 62, 8, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#17283B'; ctx.font = '26px sans-serif'; ctx.fillText(l, 150, y + 174 + i * 62)
  })
  ctx.fillStyle = '#5B6875'; ctx.font = '20px sans-serif'
  ctx.fillText('Concept prototype · Light mode only · No money information · Human help always visible', 70, 760)
  const a = document.createElement('a')
  a.download = `isecom-${hero.id}-${hero.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`
  a.href = canvas.toDataURL('image/png')
  a.click()
}

export function DesignExports() {
  const { showToast } = useDemo()
  const [printHero, setPrintHero] = useState<string | null>(null)
  const hero = heroes.find((h) => h.id === printHero)
  const print = (id: string) => {
    setPrintHero(id)
    document.body.classList.add('printing-hero')
    window.setTimeout(() => {
      window.print()
      window.setTimeout(() => { document.body.classList.remove('printing-hero'); setPrintHero(null) }, 400)
    }, 100)
  }
  return (
    <div className="u-wrap py-10 sm:py-12">
      <DesignHeading kicker="Deliverable 8" title="Hero screen exports" intro="PNG and PDF exports of the three hero screens for the written proposal. PNG downloads a shareable card; PDF uses the browser print dialogue." />

      <div className="grid lg:grid-cols-3 gap-5 no-print">
        {heroes.map((h) => (
          <Card key={h.id} className="p-6 flex flex-col">
            <Chip tone="blue">{h.id}</Chip>
            <h2 className="u-serif text-[27px] font-semibold mt-3 leading-tight">{h.title}</h2>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed flex-1">{h.note}</p>
            <div className="u-panel p-4 mt-4 space-y-1.5">{h.lines.map((l) => <div key={l} className="text-[14px] flex gap-2"><Check size={15} className="text-[var(--green)] shrink-0 mt-0.5" />{l}</div>)}</div>
            <div className="mt-5 space-y-2">
              <Button variant="primary" className="w-full" onClick={() => { drawHeroPng(h); showToast(`${h.id} PNG downloaded.`) }}><Download size={18} /> Download PNG</Button>
              <Button variant="secondary" className="w-full" onClick={() => print(h.id)}><Printer size={18} /> Print / Save as PDF</Button>
              <Link to={h.path} className="u-btn u-btn-quiet w-full">Open the screen <ArrowRight size={17} /></Link>
            </div>
          </Card>
        ))}
      </div>

      <Panel className="p-6 mt-6 no-print">
        <div className="flex items-center gap-2 font-bold"><FileText size={19} className="text-[var(--blue)]" /> Also available</div>
        <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">The monthly fleet report and the monthly service report can each be printed to PDF or downloaded as text. The style sheet, microcopy table and handoff notes can be printed from their own pages. All {SCREEN_INVENTORY.length} screens are listed in the <Link to="/screens" className="u-text-link font-bold">screen inventory</Link>.</p>
      </Panel>

      {hero && (
        <div className="print-hero">
          <div className="u-label">ISECOM Transport (concept) · Fictional data</div>
          <h1 className="u-serif u-red text-[42px] font-semibold mt-3">{hero.id} · {hero.title}</h1>
          <p className="text-[17px] mt-3">{hero.note}</p>
          <Card className="p-7 mt-7">
            <SubHeading>What this screen shows</SubHeading>
            <div className="mt-4 space-y-2">{hero.lines.map((l) => <div key={l} className="flex gap-2 text-[16px]"><Check size={18} className="text-[var(--green)] shrink-0 mt-0.5" />{l}</div>)}</div>
          </Card>
          <p className="text-[15px] text-[var(--muted)] mt-7">Concept prototype · Light mode only · No money information · Human help always visible.</p>
        </div>
      )}
    </div>
  )
}
