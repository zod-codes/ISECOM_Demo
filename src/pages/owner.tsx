import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bus, CalendarDays, CheckCircle2,
  ChevronRight, Clock, Download, FileText, Info, MapPin, Printer, Settings2,
  ShieldCheck, TrendingUp, Users, Wrench, X,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { HEAT_ROWS, INSIGHTS, VEHICLES, vehicleById, type Zone } from '../lib/data'
import { DashboardLayout, OwnerAside, type NavItem } from '../components/Shell'
import SchematicMap from '../components/SchematicMap'
import { BarChart, FullnessRing, HeatGrid, HourBars, ProgressBar, Sparkline } from '../components/Charts'
import {
  Banner, Button, Card, Chip, EmptyState, Eyebrow, KeyValue, Panel, StatusChip,
  SubHeading,
} from '../components/ui'

const nav: NavItem[] = [
  { label: 'Fleet today', path: '/owner' },
  { label: 'Vehicles', path: '/owner/vehicles' },
  { label: 'Insights', path: '/owner/insights' },
  { label: 'Monthly report', path: '/owner/report' },
  { label: 'Control', path: '/owner/control' },
]

function PrivateChip() {
  return <Chip tone="blue" icon={<ShieldCheck size={15} />}>Only you can see this</Chip>
}

function Compare({ text, up = true }: { text: string; up?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[14px] font-bold ${up ? 'text-[var(--green)]' : 'text-[var(--amber)]'}`}>
      {up ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />} {text}
    </span>
  )
}

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

export function OwnerToday() {
  const { baselineEmpty, setBaselineEmpty, vehicles } = useDemo()
  const partFull = [{ label: '6a', value: 1 }, { label: '7a', value: 6 }, { label: '8a', value: 5 }, { label: '9a', value: 3 }, { label: '10a', value: 2 }, { label: '11a', value: 1 }, { label: '1p', value: 2 }, { label: '5p', value: 4 }, { label: '7p', value: 3 }]
  const monthly = [{ label: 'Jun', value: 210 }, { label: 'Jul', value: 238 }, { label: 'Aug', value: 225 }, { label: 'Sep', value: 262 }, { label: 'Oct', value: 284 }]

  return (
    <DashboardLayout
      title="Fleet today"
      subtitle="Five questions, about one minute. Which vehicles worked, where people waited with no vehicle, which trips left part-full, what is due for service, and how activity is changing."
      nav={nav}
      aside={<OwnerAside />}
    >
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <PrivateChip />
        <Chip tone="grey" icon={<CalendarDays size={14} />}>Tuesday · fictional data</Chip>
        <Button variant="quiet" className="ml-auto" onClick={() => setBaselineEmpty(!baselineEmpty)}>{baselineEmpty ? 'Show sample data' : 'View empty state'}</Button>
        <Link to="/design/exports" className="u-btn u-btn-secondary">Export this screen</Link>
      </div>

      {baselineEmpty ? (
        <EmptyState
          title="We are building your baseline"
          body="Come back after a few days of trips. The charts will fill in quietly, with no guesswork and no alarming messages."
          action={<Button onClick={() => setBaselineEmpty(false)}>Show sample data</Button>}
        />
      ) : (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Vehicles working today</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">5 <span className="text-[20px] text-[var(--muted)]">of 8</span></div><div className="mt-3"><Compare text="Up 1 from last Tuesday" /></div></Card>
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Idle today</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">2</div><div className="mt-3"><Compare up={false} text="Down 1 from last Tuesday" /></div></Card>
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Offline in records</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">1</div><div className="mt-3 text-[14px] text-[var(--muted)]">Okada 01 · records only</div></Card>
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Trips completed</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">38</div><div className="mt-3"><Compare text="Up 4 from last Tuesday" /></div></Card>
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">How full vehicles ran</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">62%</div><div className="mt-3 text-[14px] text-[var(--muted)]">of seats filled, across all trips</div></Card>
            <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Requests with no vehicle</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">14</div><div className="mt-3"><Compare up={false} text="Down 3 from last week" /></div></Card>
          </div>

          <div className="grid xl:grid-cols-[1.25fr_0.75fr] gap-5 mt-6">
            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><Eyebrow>Question 2</Eyebrow><SubHeading className="mt-1">Where and when people waited with no vehicle</SubHeading></div>
                <Chip tone="red" icon={<Info size={14} />}>14 requests this week</Chip>
              </div>
              <div className="mt-4"><SchematicMap unserved /></div>
              <div className="mt-5 pt-5 border-t border-[var(--line)]"><HeatGrid rows={HEAT_ROWS} title="Requests by pickup point and hour · numbers, not colour alone" /></div>
            </Card>

            <div className="space-y-5">
              <Card className="p-6">
                <Eyebrow>Question 3</Eyebrow>
                <SubHeading className="mt-1">Trips that left part-full</SubHeading>
                <p className="text-[15px] text-[var(--muted)] mt-2">Mostly the 7am to 9am peak. Grouped requests could fill them.</p>
                <div className="mt-5"><BarChart data={partFull} tone="blue" unit=" part-full trips" /></div>
                <div className="mt-5"><ProgressBar value={67} label="Bus 04 morning trips under half full" /></div>
              </Card>
              <Card className="p-6">
                <Eyebrow>Question 4</Eyebrow>
                <SubHeading className="mt-1">Due for servicing</SubHeading>
                <div className="flex items-start gap-3 mt-4">
                  <span className="u-share-icon"><Wrench size={20} /></span>
                  <div><div className="font-bold text-[17px]">Keke 03</div><div className="text-[15px] text-[var(--muted)] mt-1">Routine service due this week. Driver today: Emeka.</div><Link to="/owner/vehicles/keke-03" className="u-text-link font-bold text-[14px] inline-flex items-center gap-1 mt-2">Open vehicle detail <ChevronRight size={15} /></Link></div>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid xl:grid-cols-[1fr_1fr] gap-5 mt-5">
            <Card className="p-6">
              <Eyebrow>Question 5</Eyebrow>
              <SubHeading className="mt-1">Activity over weeks and months</SubHeading>
              <p className="text-[15px] text-[var(--muted)] mt-2">Completed trips each month. A calm upward line, with the numbers beside it.</p>
              <div className="mt-5"><BarChart data={monthly} tone="green" unit=" trips" height={150} /></div>
              <div className="flex flex-wrap gap-6 mt-5 pt-5 border-t border-[var(--line)]">
                {vehicles.slice(0, 4).map((v) => (
                  <div key={v.id}><div className="text-[14px] font-bold">{v.label}</div><Sparkline values={[2, 3, 3, 5, 4, 6, 5, 7]} width={140} height={40} /><div className="text-[13px] text-[var(--muted)]">Last 8 weeks</div></div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <Eyebrow>Question 1</Eyebrow>
              <SubHeading className="mt-1">Which vehicles worked, and which stayed idle</SubHeading>
              <div className="mt-4">
                {vehicles.filter((v) => !v.recordsOnly).map((v) => (
                  <Link key={v.id} to={`/owner/vehicles/${v.id}`} className="u-vehicle-row">
                    <span className="u-vehicle-badge small"><Bus size={17} /></span>
                    <span className="font-bold text-[15px]">{v.label}</span>
                    <span className="text-[14px] text-[var(--muted)] hidden sm:inline">{v.driver} · {v.tripsToday} trips</span>
                    <span className="ml-auto"><StatusChip status={v.status} /></span>
                    <ChevronRight size={17} className="text-[var(--muted)]" />
                  </Link>
                ))}
              </div>
              <Link to="/owner/vehicles" className="u-text-link font-bold inline-flex items-center gap-2 mt-4">Open the full vehicle list <ArrowRight size={16} /></Link>
            </Card>
          </div>

          <Panel className="p-5 mt-5 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-3"><ShieldCheck size={22} className="text-[var(--blue)]" /><div><div className="font-bold">Only you can see this.</div><div className="text-[15px] text-[var(--muted)]">Your vehicles only. No other owner’s data, and no money information.</div></div></div>
            <Link to="/owner/insights" className="u-btn u-btn-primary">Read the insights <ArrowRight size={18} /></Link>
          </Panel>
        </>
      )}
    </DashboardLayout>
  )
}

export function OwnerVehicles() {
  const { vehicles } = useDemo()
  const [filter, setFilter] = useState('all')
  const shown = vehicles.filter((v) => filter === 'all' || v.status === filter)
  return (
    <DashboardLayout title="Your vehicles" subtitle="Today’s driver, trips, how full each vehicle ran, service reminders and the zones it may serve. Okada 01 appears here as a record only." nav={nav} aside={<OwnerAside />}>
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <PrivateChip />
        <label className="flex items-center gap-2 text-[14px] font-semibold ml-auto">Show
          <select className="u-select-small" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter vehicles by status">
            <option value="all">All vehicles</option><option value="free">Online and free</option><option value="on-trip">On a trip</option><option value="idle">Idle today</option><option value="offline">Offline</option>
          </select>
        </label>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="u-table">
            <thead><tr><th>Vehicle</th><th>Type</th><th>Today’s driver</th><th>Trips</th><th>Seats filled</th><th>Status</th><th>Zones</th><th></th></tr></thead>
            <tbody>
              {shown.map((v) => (
                <tr key={v.id}>
                  <td className="font-bold">{v.label}{v.recordsOnly && <div className="mt-1"><Chip tone="grey">Records only</Chip></div>}</td>
                  <td>{v.type} · {v.seats} seats</td>
                  <td>{v.driver}</td>
                  <td>{v.tripsToday}</td>
                  <td>{v.fullness}%</td>
                  <td><StatusChip status={v.status} /></td>
                  <td className="text-[14px]">{v.zones.join(', ')}</td>
                  <td><Link to={`/owner/vehicles/${v.id}`} className="u-text-link font-bold inline-flex items-center gap-1">Detail <ChevronRight size={15} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <Card className="p-5"><div className="flex items-center gap-2 font-bold"><Wrench size={18} className="text-[var(--amber)]" /> Service reminder</div><p className="text-[15px] text-[var(--muted)] mt-2">Keke 03 is due for its routine service this week. It avoids a breakdown at peak time.</p><Link to="/owner/vehicles/keke-03" className="u-text-link font-bold text-[14px] mt-2 inline-block">Open Keke 03</Link></Card>
        <Card className="p-5"><div className="flex items-center gap-2 font-bold"><MapPin size={18} className="text-[var(--blue)]" /> Permission rules</div><p className="text-[15px] text-[var(--muted)] mt-2">Okadas are community-only and never enter estates. Some kekes serve one estate only. ISECOM sets these rules.</p><Link to="/owner/control" className="u-text-link font-bold text-[14px] mt-2 inline-block">See zones and approved drivers</Link></Card>
      </div>
    </DashboardLayout>
  )
}

export function OwnerVehicleDetail() {
  const { id } = useParams()
  const { zoneRules, approvedDrivers } = useDemo()
  const v = vehicleById(id || 'bus-04') || VEHICLES[0]
  const zones = zoneRules[v.id] || v.zones
  const drivers = approvedDrivers[v.id] || v.approvedDrivers
  return (
    <DashboardLayout title={v.label} subtitle="One vehicle, one page: today’s driver, trips, how full it ran, busy and quiet hours, service reminders and an activity log." nav={nav} aside={<OwnerAside />}>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <PrivateChip />
        <StatusChip status={v.status} />
        <Link to="/owner/vehicles" className="u-text-link font-bold text-[14px] ml-auto inline-flex items-center gap-1">All vehicles <ArrowRight size={15} /></Link>
      </div>

      {v.recordsOnly ? (
        <Banner tone="blue" icon={<Info size={20} />}>{v.note} It has no trips, no driver and no activity log in this concept.</Banner>
      ) : null}

      <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-5">
        <div className="space-y-5">
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <span className="u-vehicle-badge big"><Bus size={30} /></span>
              <div><div className="u-serif text-[30px] font-semibold">{v.label}</div><div className="text-[15px] text-[var(--muted)]">{v.type} · {v.seats} seats · {v.zones.includes('Estate A') && v.zones.includes('Community') ? 'community-wide' : v.zones.join(' only')}</div></div>
            </div>
            <div className="mt-5"><FullnessRing value={v.fullness} label={`of seats filled across ${v.tripsToday} trips today`} /></div>
          </Card>

          <Card className="p-6">
            <Eyebrow>Busy and quiet hours</Eyebrow>
            <div className="mt-4"><HourBars values={v.busyHours} /></div>
            <p className="text-[15px] text-[var(--muted)] mt-4">Busiest between 7am and 9am. Quietest after 7pm.</p>
          </Card>

          <Card className="p-6">
            <Eyebrow>Activity log</Eyebrow>
            <p className="text-[15px] text-[var(--muted)] mt-2 mb-3">Which driver used this vehicle, and when.</p>
            {v.activity.length === 0 ? (
              <EmptyState title="No activity yet" body="We are building your baseline. Activity will appear after the first trips." />
            ) : (
              <div>
                {v.activity.map((a, i) => (
                  <div key={i} className="flex gap-4 py-3 border-b border-[var(--line)] last:border-0">
                    <span className="text-[14px] font-bold text-[var(--blue-dark)] w-[80px] shrink-0">{a.time}</span>
                    <div><div className="text-[15px] font-semibold">{a.event}</div><div className="text-[14px] text-[var(--muted)]">Driver: {a.driver}</div></div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-6">
            <Eyebrow>Today</Eyebrow>
            <div className="mt-2">
              <KeyValue k="Driver" v={v.driver} />
              <KeyValue k="Trips completed" v={v.tripsToday} />
              <KeyValue k="Seats filled" v={`${v.fullness}%`} />
              <KeyValue k="Status" v={<StatusChip status={v.status} />} />
            </div>
          </Card>
          <Card className="p-6">
            <Eyebrow>Service</Eyebrow>
            <div className="mt-3 flex gap-3 items-start">
              <Wrench size={20} className={v.serviceDue ? 'text-[var(--amber)]' : 'text-[var(--green)]'} />
              <div><div className="font-bold text-[16px]">{v.serviceDue || 'No service due'}</div><p className="text-[15px] text-[var(--muted)] mt-1">{v.serviceDue ? 'Why it matters: it avoids a breakdown at peak time.' : 'Routine service is up to date.'}</p></div>
            </div>
          </Card>
          <Card className="p-6">
            <Eyebrow>Zones this vehicle may serve</Eyebrow>
            <div className="flex flex-wrap gap-2 mt-3">{zones.map((z) => <Chip key={z} tone="blue" icon={<MapPin size={13} />}>{z}</Chip>)}</div>
            <p className="text-[15px] text-[var(--muted)] mt-3">These rules are set by ISECOM. {v.recordsOnly ? 'Okadas never enter estates and are not requestable in this concept.' : v.note || ''}</p>
            <Link to="/owner/control" className="u-text-link font-bold text-[14px] mt-3 inline-flex items-center gap-1">Manage zones and drivers <ArrowRight size={15} /></Link>
          </Card>
          <Card className="p-6">
            <Eyebrow>Approved drivers</Eyebrow>
            <div className="flex flex-wrap gap-2 mt-3">{drivers.length ? drivers.map((d) => <Chip key={d} tone="green" icon={<Users size={13} />}>{d}</Chip>) : <span className="text-[15px] text-[var(--muted)]">No driver assigned in this concept.</span>}</div>
          </Card>
          <Panel className="p-5">
            <div className="flex items-center gap-2 font-bold text-[15px]"><ShieldCheck size={18} className="text-[var(--blue)]" /> Only you can see this.</div>
            <p className="text-[15px] text-[var(--muted)] mt-2">This is your vehicle record only. No money information appears anywhere in the owner view.</p>
          </Panel>
        </div>
      </div>
    </DashboardLayout>
  )
}

export function OwnerInsights() {
  const [open, setOpen] = useState<string | null>('idle')
  return (
    <DashboardLayout title="Insights, in plain language" subtitle="Short cards that feel useful, not alarming. Every card says why it matters and shows the numbers behind it." nav={nav} aside={<OwnerAside />}>
      <div className="flex flex-wrap items-center gap-2 mb-5"><PrivateChip /><Chip tone="grey">This week · fictional data</Chip></div>
      <div className="grid lg:grid-cols-2 gap-5">
        {INSIGHTS.map((ins, i) => (
          <Card key={ins.id} className="p-6">
            <div className="flex items-start gap-3">
              <span className="u-insight-num">{i + 1}</span>
              <div className="min-w-0">
                <Eyebrow>{ins.title}</Eyebrow>
                <h2 className="text-[19px] font-semibold mt-2 leading-snug">{ins.text}</h2>
              </div>
            </div>
            <div className="u-why mt-4"><strong>Why it matters:</strong> {ins.why}</div>
            <button className="u-text-link font-bold text-[15px] mt-4 inline-flex items-center gap-1" onClick={() => setOpen(open === ins.id ? null : ins.id)}>
              {open === ins.id ? 'Hide the data' : 'Show the data behind this'} <ChevronRight size={16} className={open === ins.id ? 'rotate-90 transition-transform' : 'transition-transform'} />
            </button>
            {open === ins.id && (
              <div className="u-panel p-4 mt-3">
                <div className="u-label mb-2">The numbers</div>
                <ul className="space-y-1.5">{ins.data.map((d) => <li key={d} className="flex gap-2 text-[15px]"><CheckCircle2 size={16} className="text-[var(--blue)] shrink-0 mt-0.5" />{d}</li>)}</ul>
                {ins.id === 'unserved' && <div className="mt-4"><BarChart data={[{ label: 'Mon', value: 2 }, { label: 'Tue', value: 4 }, { label: 'Wed', value: 3 }, { label: 'Thu', value: 3 }, { label: 'Fri', value: 2 }]} tone="red" height={90} /></div>}
                {ins.id === 'idle' && <div className="mt-4"><ProgressBar value={63} label="Vehicles working between 7:00 and 9:00" /></div>}
                {ins.id === 'service' && <div className="mt-4"><Sparkline values={[3, 4, 4, 5, 6, 7, 7]} width={220} height={48} /></div>}
              </div>
            )}
          </Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 mt-5">
        <Panel className="p-6">
          <div className="flex items-center gap-2 font-bold text-[16px]"><TrendingUp size={19} className="text-[var(--blue)]" /> Early on, there is little data</div>
          <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">We are building your baseline. Come back after a few days of trips. Insights appear calmly as the picture fills in.</p>
          <Link to="/owner" className="u-text-link font-bold text-[14px] mt-3 inline-flex items-center gap-1">See the empty state on Fleet today <ArrowRight size={15} /></Link>
        </Panel>
        <Panel className="p-6">
          <div className="flex items-center gap-2 font-bold text-[16px]"><ShieldCheck size={19} className="text-[var(--blue)]" /> Only you can see this.</div>
          <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">These insights use your vehicles only. No other owner’s data is shown, and no earnings, remittance or payout information appears anywhere.</p>
        </Panel>
      </div>
    </DashboardLayout>
  )
}

export function OwnerReport() {
  const { vehicles } = useDemo()
  const report = [
    'ISECOM Transport (concept) · Monthly fleet report',
    'Fictional data · October 2026 · For the fleet owner only',
    '',
    'Vehicles in records: 8',
    'Vehicles that worked: 7',
    'Trips completed: 812',
    'Seats filled across trips: 61%',
    'Requests with no vehicle: 42',
    'Busiest window: 7:00 to 9:00 am',
    'Service due: Keke 03, routine service',
    '',
    'Vehicle activity',
    ...vehicles.map((v) => `${v.label}: ${v.tripsToday} trips today, ${v.fullness}% seats filled, driver ${v.driver}`),
    '',
    'Insights: 3 of 8 vehicles were not working between 7:00 and 9:00 on Tuesday. 14 requests from Market Junction between 7:30 and 8:30 got no vehicle. Bus 04 left 6 of 9 morning trips under half full. Keke 03 is due for routine service.',
    '',
    'Only you can see this. No money information is included.',
  ].join('\n')

  return (
    <DashboardLayout title="Monthly report" subtitle="A one-page summary you can print or share. Plain numbers, plain language, and only your fleet." nav={nav} aside={<OwnerAside />}>
      <div className="flex flex-wrap items-center gap-3 mb-5 no-print">
        <PrivateChip />
        <Button variant="primary" className="ml-auto" onClick={() => window.print()}><Printer size={18} /> Print / Save as PDF</Button>
        <Button variant="secondary" onClick={() => downloadText('isecom-fleet-report-october-2026.txt', report)}><Download size={18} /> Download text</Button>
      </div>

      <Card className="p-8 sm:p-12 u-report">
        <div className="flex flex-wrap justify-between gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div><div className="u-label">ISECOM Transport (concept)</div><h1 className="u-serif u-red text-[40px] font-semibold mt-2 leading-tight">Monthly fleet report</h1><p className="text-[16px] text-[var(--muted)] mt-2">October 2026 · Fictional data</p></div>
          <div className="text-right"><div className="font-bold">For the fleet owner</div><div className="text-[15px] text-[var(--muted)] mt-1">Only you can see this.</div><div className="text-[15px] text-[var(--muted)]">One page · ready to print</div></div>
        </div>

        <div className="grid sm:grid-cols-4 gap-4 my-8">
          {[['Vehicles in records', '8'], ['Trips completed', '812'], ['Seats filled', '61%'], ['Unserved requests', '42']].map(([k, v]) => (
            <div key={k} className="u-panel p-4"><div className="text-[14px] font-semibold text-[var(--muted)]">{k}</div><div className="u-serif text-[32px] font-semibold mt-1">{v}</div></div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">
          <div>
            <SubHeading>Vehicle activity</SubHeading>
            <div className="overflow-x-auto mt-3">
              <table className="u-table"><thead><tr><th>Vehicle</th><th>Driver</th><th>Trips today</th><th>Seats filled</th></tr></thead>
                <tbody>{vehicles.map((v) => <tr key={v.id}><td className="font-bold">{v.label}</td><td>{v.driver}</td><td>{v.tripsToday}</td><td>{v.fullness}%</td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <div>
            <SubHeading>What changed this month</SubHeading>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed">
              <p>Trips completed rose from 760 to 812. Seats filled stayed about the same at 61%.</p>
              <p>Requests with no vehicle fell from 55 to 42. Most were at Market Junction between 7:30 and 8:30 am.</p>
              <p>Keke 03 is due for its routine service. Booking it early avoids a breakdown at peak time.</p>
            </div>
            <div className="mt-5"><BarChart data={[{ label: 'Jun', value: 680 }, { label: 'Jul', value: 710 }, { label: 'Aug', value: 735 }, { label: 'Sep', value: 760 }, { label: 'Oct', value: 812 }]} tone="green" height={110} /></div>
          </div>
        </div>

        <div className="border-t border-[var(--line)] mt-8 pt-5 flex flex-wrap gap-4 justify-between text-[14px] text-[var(--muted)]">
          <span>ISECOM Transport (concept) · Placeholder wordmark, no official logo used.</span>
          <span>No money information is included in this report.</span>
        </div>
      </Card>
    </DashboardLayout>
  )
}

export function OwnerControl() {
  const { vehicles, zoneRules, approvedDrivers, toggleZone, toggleDriverApproval, showToast } = useDemo()
  const allDrivers = ['Musa', 'Tunde', 'Femi', 'Chidi', 'Emeka', 'Bayo', 'Segun']
  const zones: Zone[] = ['Community', 'Estate A', 'Estate B']
  return (
    <DashboardLayout title="Control: vehicles, drivers and zones" subtitle="Manage your vehicles and approved drivers, and see which zones each vehicle may serve under ISECOM’s rules." nav={nav} aside={<OwnerAside />}>
      <div className="flex flex-wrap items-center gap-2 mb-5"><PrivateChip /><Chip tone="grey" icon={<Settings2 size={14} />}>ISECOM sets the permission rules</Chip></div>

      <Banner tone="blue" icon={<Info size={20} />}>Buses can serve the whole community. Some kekes are estate-specific. Okadas are community-only, never enter estates, and are not requestable in this concept. These rules cannot be widened here.</Banner>

      <Card className="p-6 mt-5">
        <SubHeading>Vehicle permissions and approved drivers</SubHeading>
        <p className="text-[15px] text-[var(--muted)] mt-2">Tick a zone or a driver to change it. Okada 01 is locked to community-only records.</p>
        <div className="mt-5 space-y-4">
          {vehicles.map((v) => {
            const currentZones = zoneRules[v.id] || v.zones
            const currentDrivers = approvedDrivers[v.id] || v.approvedDrivers
            const locked = v.recordsOnly
            return (
              <div key={v.id} className="u-control-row">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="u-vehicle-badge small"><Bus size={17} /></span>
                  <div className="font-bold text-[17px]">{v.label}</div>
                  <Chip tone="grey">{v.type} · {v.seats} seats</Chip>
                  {locked && <Chip tone="amber">Records only</Chip>}
                </div>
                <div className="grid md:grid-cols-2 gap-5 mt-4">
                  <div>
                    <div className="u-label mb-2">Zones it may serve</div>
                    <div className="flex flex-wrap gap-2">
                      {zones.map((z) => {
                        const checked = currentZones.includes(z)
                        const disabled = locked && z !== 'Community'
                        return (
                          <button key={z} disabled={disabled} onClick={() => { toggleZone(v.id, z); showToast(`${v.label} ${checked ? 'can no longer' : 'can now'} serve ${z}.`) }} className={`u-perm-chip ${checked ? 'is-active' : ''} ${disabled ? 'is-locked' : ''}`} aria-pressed={checked}>
                            {checked ? <CheckCircle2 size={15} /> : <X size={15} />} {z}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="u-label mb-2">Approved drivers</div>
                    <div className="flex flex-wrap gap-2">
                      {allDrivers.map((d) => {
                        const checked = currentDrivers.includes(d)
                        return (
                          <button key={d} disabled={locked} onClick={() => { toggleDriverApproval(v.id, d); showToast(`${d} ${checked ? 'removed from' : 'approved for'} ${v.label}.`) }} className={`u-perm-chip ${checked ? 'is-active' : ''} ${locked ? 'is-locked' : ''}`} aria-pressed={checked}>
                            {checked ? <CheckCircle2 size={15} /> : <Users size={15} />} {d}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
                {v.note && <p className="text-[14px] text-[var(--muted)] mt-3">{v.note}</p>}
              </div>
            )
          })}
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 gap-4 mt-5">
        <Panel className="p-5"><div className="flex items-center gap-2 font-bold"><Clock size={18} className="text-[var(--blue)]" /> Who sees what</div><p className="text-[15px] text-[var(--muted)] mt-2">Drivers see their own trips. Owners see only their own vehicles. Management sees service-level summaries only. No one sees another owner’s data.</p></Panel>
        <Panel className="p-5"><div className="flex items-center gap-2 font-bold"><FileText size={18} className="text-[var(--blue)]" /> Reference data</div><p className="text-[15px] text-[var(--muted)] mt-2">Approved pickup points, service zones and permission rules are viewed and approved by ISECOM management.</p><Link to="/management/reference" className="u-text-link font-bold text-[14px] mt-2 inline-flex items-center gap-1">Open management reference data <ArrowRight size={15} /></Link></Panel>
      </div>
    </DashboardLayout>
  )
}
