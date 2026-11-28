import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Bell, CheckCircle2, Clock, Download, FileText, Info, MapPin,
  Printer, ShieldCheck, Users,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { HEAT_ROWS, PICKUP_POINTS, VEHICLES } from '../lib/data'
import { DashboardLayout, ManagementAside, type NavItem } from '../components/Shell'
import { BarChart, HeatGrid } from '../components/Charts'
import {
  Banner, Button, Card, Chip, Eyebrow, Field, KeyValue, Panel, SelectInput,
  SubHeading, TextInput,
} from '../components/ui'

const nav: NavItem[] = [
  { label: 'Service summary', path: '/management' },
  { label: 'Reference data', path: '/management/reference' },
  { label: 'Notices', path: '/management/notices' },
  { label: 'Reports', path: '/management/reports' },
]

function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

export function ManagementSummary() {
  const byPoint = PICKUP_POINTS.map((p, i) => ({ label: p.name.split(' ')[0], value: [38, 52, 34, 28, 24, 18][i] }))
  return (
    <DashboardLayout
      title="Service summary"
      subtitle="Requests, completed journeys, average wait, unserved requests and busy times. Service-level evidence for ISECOM management, without any owner’s fleet data."
      nav={nav}
      aside={<ManagementAside />}
    >
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <Chip tone="blue" icon={<ShieldCheck size={15} />}>Service-level summaries only</Chip>
        <Chip tone="grey">October 2026 · fictional data</Chip>
        <Link to="/management/reports" className="u-btn u-btn-secondary ml-auto"><FileText size={17} /> Monthly report</Link>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Requests</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">214</div><div className="text-[14px] text-[var(--muted)] mt-3">Across all pickup points</div></Card>
        <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Completed journeys</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">196</div><div className="text-[14px] text-[var(--green)] font-bold mt-3">92 of every 100 requests</div></Card>
        <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Average wait</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">8 <span className="text-[20px] text-[var(--muted)]">min</span></div><div className="text-[14px] text-[var(--muted)] mt-3">Down 2 min from last month</div></Card>
        <Card className="p-5"><div className="text-[14px] font-semibold text-[var(--muted)]">Unserved requests</div><div className="u-serif text-[40px] font-semibold leading-none mt-2">14</div><div className="text-[14px] text-[var(--muted)] mt-3">Mostly 7:30 to 8:30 am</div></Card>
      </div>

      <Card className="p-6 mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div><Eyebrow>Busy times</Eyebrow><SubHeading className="mt-1">Requests by hour and pickup point</SubHeading></div>
          <Chip tone="grey" icon={<Clock size={14} />}>Numbers, not colour alone</Chip>
        </div>
        <div className="mt-5"><HeatGrid rows={HEAT_ROWS} /></div>
      </Card>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 mt-5">
        <Card className="p-6">
          <Eyebrow>By pickup point</Eyebrow>
          <SubHeading className="mt-1">Where requests start</SubHeading>
          <div className="mt-5"><BarChart data={byPoint} unit=" requests" height={140} /></div>
          <p className="text-[15px] text-[var(--muted)] mt-4">Market Junction and Main Gate are the busiest points in this sample week.</p>
        </Card>
        <div className="space-y-5">
          <Panel className="p-6">
            <div className="flex items-center gap-2 font-bold text-[16px]"><Info size={19} className="text-[var(--blue)]" /> What this tells us</div>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Demand peaks early in the morning and in the evening. The 7am to 9am window has the most unserved requests. These are service-level figures; they do not identify any owner or vehicle.</p>
          </Panel>
          <Card className="p-6">
            <Eyebrow>Scope</Eyebrow>
            <div className="mt-3 space-y-2 text-[15px]">
              <div className="flex gap-2"><CheckCircle2 size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> Requests, journeys, waits and notices.</div>
              <div className="flex gap-2"><CheckCircle2 size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> Approved pickup points, zones and permission rules.</div>
              <div className="flex gap-2"><CheckCircle2 size={17} className="text-[var(--green)] shrink-0 mt-0.5" /> No owner fleet data, no driver records, no money information.</div>
            </div>
            <Link to="/management/reference" className="u-text-link font-bold text-[14px] mt-4 inline-flex items-center gap-1">Open reference data <ArrowRight size={15} /></Link>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

export function ManagementReference() {
  const { approvals, toggleApproval, zoneRules, showToast } = useDemo()
  return (
    <DashboardLayout
      title="Reference data"
      subtitle="Approved pickup points, service zones and vehicle permission rules. Management can view and approve these; the rules stay under ISECOM control."
      nav={nav}
      aside={<ManagementAside />}
    >
      <div className="flex flex-wrap items-center gap-2 mb-5"><Chip tone="blue" icon={<ShieldCheck size={15} />}>Service-level summaries only</Chip><Chip tone="grey">Fictional set · to be replaced after discovery</Chip></div>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5">
        <Card className="p-6">
          <SubHeading>Approved pickup points</SubHeading>
          <p className="text-[15px] text-[var(--muted)] mt-2">Residents choose from this list only. No free-form pins.</p>
          <div className="mt-4">
            {PICKUP_POINTS.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center gap-3 py-3 border-b border-[var(--line)] last:border-0">
                <span className="u-pin"><MapPin size={17} /></span>
                <div className="min-w-0"><div className="font-bold text-[16px]">{p.name}</div><div className="text-[14px] text-[var(--muted)]">{p.zone}{p.nearest ? ' · nearest to the main entrance' : ''}</div></div>
                <div className="ml-auto flex items-center gap-2">
                  <Chip tone={approvals[p.id] ? 'green' : 'amber'}>{approvals[p.id] ? 'Approved' : 'Pending approval'}</Chip>
                  <Button variant="secondary" onClick={() => { toggleApproval(p.id); showToast(`${p.name} ${approvals[p.id] ? 'moved to pending' : 'approved'}.`) }}>{approvals[p.id] ? 'Review' : 'Approve'}</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-6">
            <Eyebrow>Service zones</Eyebrow>
            <div className="mt-3 flex flex-wrap gap-2">{['Community', 'Estate A', 'Estate B'].map((z) => <Chip key={z} tone="blue" icon={<MapPin size={13} />}>{z}</Chip>)}</div>
            <p className="text-[15px] text-[var(--muted)] mt-3 leading-relaxed">Real estate names, pickup points and zones will come after discovery. This set is fictional.</p>
          </Card>
          <Card className="p-6">
            <Eyebrow>Vehicle permission rules</Eyebrow>
            <div className="mt-3 space-y-3">
              <div className="u-rule-row"><strong>Buses</strong><span>Can serve the whole community, including estates.</span></div>
              <div className="u-rule-row"><strong>Some kekes</strong><span>Estate-specific. Keke 02 serves Estate A only; Keke 08 serves Estate B only.</span></div>
              <div className="u-rule-row"><strong>Other kekes</strong><span>Serve the wider community.</span></div>
              <div className="u-rule-row"><strong>Okadas</strong><span>Community only, never enter estates. Not requestable in this concept. They appear only in vehicle records and these rules.</span></div>
            </div>
          </Card>
          <Panel className="p-5">
            <div className="flex items-center gap-2 font-bold text-[15px]"><Users size={18} className="text-[var(--blue)]" /> Who keeps control</div>
            <p className="text-[15px] text-[var(--muted)] mt-2">ISECOM management and the fleet owners keep control of vehicles, drivers, dispatch policy, fares and money. The technology provider only supplies the digital layer.</p>
          </Panel>
        </div>
      </div>

      <Card className="p-6 mt-5">
        <SubHeading>Zones each vehicle may serve</SubHeading>
        <div className="overflow-x-auto mt-4">
          <table className="u-table"><thead><tr><th>Vehicle</th><th>Type</th><th>Zones</th><th>Rule</th></tr></thead>
            <tbody>{VEHICLES.map((v) => (
              <tr key={v.id}>
                <td className="font-bold">{v.label}</td><td>{v.type}</td>
                <td>{(zoneRules[v.id] || v.zones).join(', ')}</td>
                <td className="text-[14px] text-[var(--muted)]">{v.recordsOnly ? 'Records only · not requestable' : v.zones.length === 1 ? 'Estate-specific' : 'Community-wide'}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  )
}

export function ManagementNotices() {
  const { notices, publishNotice, toggleNotice, showToast } = useDemo()
  const [title, setTitle] = useState('Service until 11pm this Friday')
  const [body, setBody] = useState('ISECOM has announced service until 11pm this Friday.')
  const [kind, setKind] = useState<'hours' | 'flood' | 'pickup'>('hours')

  return (
    <DashboardLayout title="Notices" subtitle="Publish and review service notices such as extended hours, a flooded route or a closed pickup point." nav={nav} aside={<ManagementAside />}>
      <div className="flex flex-wrap items-center gap-2 mb-5"><Chip tone="blue" icon={<ShieldCheck size={15} />}>Service-level summaries only</Chip><Link to="/dispatch/notices" className="u-text-link font-bold text-[14px] ml-auto inline-flex items-center gap-1">Dispatcher notice desk <ArrowRight size={15} /></Link></div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
        <Card className="p-6">
          <SubHeading>Publish a notice</SubHeading>
          <div className="space-y-5 mt-5">
            <Field label="Type" htmlFor="m-kind"><SelectInput id="m-kind" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}><option value="hours">Extended hours</option><option value="flood">Flooding on a route</option><option value="pickup">Closed pickup point</option></SelectInput></Field>
            <Field label="Short heading" htmlFor="m-title"><TextInput id="m-title" value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
            <Field label="Message" htmlFor="m-body" hint="Plain English, sentence case, one or two short sentences."><TextInput id="m-body" value={body} onChange={(e) => setBody(e.target.value)} /></Field>
            <Button variant="primary" size="lg" onClick={() => { publishNotice({ kind, title: title.trim() || 'Service notice', body: body.trim() || 'Please call the dispatcher.' }); showToast('Notice published and reviewed.') }}><Bell size={18} /> Publish and review</Button>
            <Banner tone="blue" icon={<Info size={19} />}>Notices appear on the resident start screen and notices page. Dispatchers can also publish them from their desk.</Banner>
          </div>
        </Card>

        <Card className="p-6">
          <SubHeading>Notice history</SubHeading>
          <div className="mt-4 space-y-3">
            {notices.map((n) => (
              <div key={n.id} className="flex gap-3 items-start py-3 border-b border-[var(--line)] last:border-0">
                <span className="u-notice-icon"><Bell size={17} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><span className="font-bold text-[16px]">{n.title}</span>{n.active && <Chip tone="amber">Active now</Chip>}</div>
                  <div className="text-[15px] text-[var(--muted)] mt-1">{n.body}</div>
                  <div className="text-[13px] text-[var(--muted)] mt-1">{n.time} · {n.kind === 'hours' ? 'Extended hours' : n.kind === 'flood' ? 'Flooding' : 'Closed pickup'}</div>
                </div>
                <button className="u-text-link text-[14px] font-bold shrink-0" onClick={() => { toggleNotice(n.id); showToast(n.active ? 'Notice turned off.' : 'Notice shown to residents.') }}>{n.active ? 'Turn off' : 'Show'}</button>
              </div>
            ))}
          </div>
          <Link to="/resident/notices" className="u-text-link font-bold text-[14px] mt-4 inline-flex items-center gap-1">See how a resident reads these <ArrowRight size={15} /></Link>
        </Card>
      </div>
    </DashboardLayout>
  )
}

export function ManagementReports() {
  const report = [
    'ISECOM Transport (concept) · Monthly service report',
    'October 2026 · Fictional data · Service-level summaries only',
    '',
    'Requests: 214',
    'Completed journeys: 196',
    'Average wait: 8 minutes',
    'Unserved requests: 14',
    'Busiest window: 7:00 to 9:00 am',
    'Busiest pickup point: Market Junction',
    '',
    'Requests by pickup point',
    'Main Gate: 38',
    'Market Junction: 52',
    'Estate A Gate: 34',
    'Estate B Gate: 28',
    'Clinic Junction: 24',
    'Church Road: 18',
    '',
    'No owner fleet data, no driver records and no money information are included.',
  ].join('\n')

  return (
    <DashboardLayout title="Reports" subtitle="A downloadable monthly service report. Service-level evidence only, with no owner fleet data." nav={nav} aside={<ManagementAside />}>
      <div className="flex flex-wrap items-center gap-3 mb-5 no-print">
        <Chip tone="blue" icon={<ShieldCheck size={15} />}>Service-level summaries only</Chip>
        <Button variant="primary" className="ml-auto" onClick={() => downloadText('isecom-service-report-october-2026.txt', report)}><Download size={18} /> Download report</Button>
        <Button variant="secondary" onClick={() => window.print()}><Printer size={18} /> Print / Save as PDF</Button>
      </div>

      <Card className="p-8 sm:p-12 u-report">
        <div className="flex flex-wrap justify-between gap-4 border-b-2 border-[var(--ink)] pb-6">
          <div><div className="u-label">ISECOM Transport (concept)</div><h1 className="u-serif u-red text-[40px] font-semibold mt-2 leading-tight">Monthly service report</h1><p className="text-[16px] text-[var(--muted)] mt-2">October 2026 · Fictional data</p></div>
          <div className="text-right"><div className="font-bold">For ISECOM management</div><div className="text-[15px] text-[var(--muted)] mt-1">Service-level summaries only</div></div>
        </div>
        <div className="grid sm:grid-cols-4 gap-4 my-8">
          {[['Requests', '214'], ['Completed journeys', '196'], ['Average wait', '8 min'], ['Unserved', '14']].map(([k, v]) => (
            <div key={k} className="u-panel p-4"><div className="text-[14px] font-semibold text-[var(--muted)]">{k}</div><div className="u-serif text-[32px] font-semibold mt-1">{v}</div></div>
          ))}
        </div>
        <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
          <div><SubHeading>Requests by pickup point</SubHeading><div className="mt-2"><KeyValue k="Main Gate" v="38" /><KeyValue k="Market Junction" v="52" /><KeyValue k="Estate A Gate" v="34" /><KeyValue k="Estate B Gate" v="28" /><KeyValue k="Clinic Junction" v="24" /><KeyValue k="Church Road" v="18" /></div></div>
          <div><SubHeading>Busy times</SubHeading><div className="mt-4"><HeatGrid rows={HEAT_ROWS} /></div></div>
        </div>
        <div className="border-t border-[var(--line)] mt-8 pt-5 text-[14px] text-[var(--muted)]">No owner fleet data, no driver records and no money information are included in this report.</div>
      </Card>
    </DashboardLayout>
  )
}
