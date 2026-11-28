import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertTriangle, ArrowRight, Bell, Bus, CheckCircle2, ChevronRight, Clock,
  Info, MapPin, Phone, Plus, RefreshCw, ShieldCheck, Users, Wrench, X,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { DESTINATIONS, PICKUP_POINTS, VEHICLES } from '../lib/data'
import { DashboardLayout, DispatchAside, type NavItem } from '../components/Shell'
import {
  Banner, Button, Card, Chip, EmptyState, Eyebrow, Field, KeyValue, Panel,
  SelectInput, StatusChip, SubHeading, TextInput,
} from '../components/ui'

const nav: NavItem[] = [
  { label: 'Request queue', path: '/dispatch' },
  { label: 'Create request for a caller', path: '/dispatch/create' },
  { label: 'Publish a notice', path: '/dispatch/notices' },
]

export function DispatchQueue() {
  const { queue, vehicles, assignVehicle, updateRequest, scenario, setScenario, showToast, createCallerRequest } = useDemo()
  const [conflict, setConflict] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [assignChoice, setAssignChoice] = useState<Record<string, string>>({})
  const waiting = queue.filter((r) => r.status === 'requested' || r.status === 'still-looking')
  const sorted = [...waiting].sort((a, b) => b.waitMinutes - a.waitMinutes)
  const freeVehicles = vehicles.filter((v) => !v.recordsOnly && v.status === 'free')

  const compatible = (id: string) => {
    const r = queue.find((x) => x.id === id)
    if (!r || !r.share) return false
    return queue.some((x) => x.id !== id && x.share && x.pickup === r.pickup && x.destination === r.destination)
  }

  const assign = (id: string) => {
    const vehicleId = assignChoice[id] || freeVehicles[0]?.id
    if (!vehicleId) { showToast('No free vehicle right now. Leave this request for drivers.'); return }
    assignVehicle(id, vehicleId)
    showToast(`Assigned ${vehicles.find((v) => v.id === vehicleId)?.label}. The resident will see “Accepted”.`)
  }

  return (
    <DashboardLayout
      title="Request queue"
      subtitle="Every waiting request and every available vehicle on one screen. Longest wait first. A missed request is the main thing to avoid."
      nav={nav}
      aside={<DispatchAside />}
    >
      <div className="flex flex-wrap gap-2 mb-5">
        <Chip tone="blue" icon={<Clock size={14} />}>{waiting.length} waiting</Chip>
        <Chip tone="green" icon={<Bus size={14} />}>{freeVehicles.length} online and free</Chip>
        {sorted[0] && <Chip tone="red" icon={<AlertTriangle size={14} />}>Longest wait {sorted[0].waitMinutes} min</Chip>}
        <Link to="/dispatch/create" className="u-btn u-btn-primary ml-auto"><Plus size={18} /> Create request for a caller</Link>
        <Link to="/dispatch/notices" className="u-btn u-btn-secondary"><Bell size={18} /> Publish a notice</Link>
      </div>

      {scenario === 'weak-connection' && (
        <Banner tone="red" title="Poor connection" icon={<RefreshCw size={20} />}>
          Last updated 2 min ago. Showing the last known state. Phone calls and walk-ups can still be entered by hand.
          <div className="mt-3"><Button variant="danger" onClick={() => { setScenario('normal'); showToast('Connection restored. Queue refreshed.') }}>Retry connection</Button></div>
        </Banner>
      )}

      {conflict && (
        <Banner tone="amber" title="Two dispatchers, one request" icon={<Users size={20} />}>
          Another dispatcher opened {sorted[0]?.id || 'this request'} just now. The screen shows who acted last. Refresh to see the current state.
          <div className="mt-3"><Button variant="secondary" onClick={() => { setConflict(false); showToast('Queue refreshed. Last action shown.') }}>Refresh queue</Button></div>
        </Banner>
      )}

      <div className="grid xl:grid-cols-[1.55fr_1fr] gap-5 items-start">
        <div>
          <div className="flex items-center justify-between mb-3">
            <SubHeading>Waiting requests</SubHeading>
            <span className="text-[14px] text-[var(--muted)]">Colour and text together flag long waits</span>
          </div>
          {sorted.length === 0 ? (
            <EmptyState title="No requests waiting" body="The queue is clear. New requests from the app, phone calls and walk-ups will appear here." action={<Button onClick={() => { createCallerRequest({ pickup: 'Main Gate', destination: 'Market Junction', vehicleType: 'Bus', passengers: 1, source: 'caller' }); showToast('Sample request added.') }}>Add a sample request</Button>} />
          ) : (
            <div className="space-y-3">
              {sorted.map((r) => (
                <Card key={r.id} className={`p-5 ${r.waitMinutes >= 10 ? 'u-long-wait' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[15px] text-[var(--blue-dark)]">{r.id}</span>
                    <StatusChip status={r.status} />
                    {r.waitMinutes >= 10 && <Chip tone="red" icon={<AlertTriangle size={13} />}>Long wait · act first</Chip>}
                    {compatible(r.id) && <Chip tone="green" icon={<Users size={13} />}>Could share a vehicle</Chip>}
                    <span className="ml-auto text-[14px] font-bold flex items-center gap-1"><Clock size={15} /> Waiting {r.waitMinutes} min</span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 mt-4">
                    <div className="u-panel p-3"><div className="u-label">Pickup</div><div className="font-bold text-[17px] mt-1 flex items-center gap-2"><MapPin size={17} className="text-[var(--blue)]" /> {r.pickup}</div></div>
                    <div className="u-panel p-3"><div className="u-label">Destination</div><div className="font-bold text-[17px] mt-1 flex items-center gap-2"><ChevronRight size={17} className="text-[var(--blue)]" /> {r.destination}</div></div>
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[15px] text-[var(--muted)]">
                    <span><strong className="text-[var(--ink)]">{r.passengers}</strong> {r.passengers === 1 ? 'passenger' : 'passengers'}</span>
                    <span><strong className="text-[var(--ink)]">{r.vehicleType}</strong> requested</span>
                    <span>{r.share ? 'Happy to share' : 'Not sharing'}</span>
                    <span>{r.source === 'app' ? 'From the app' : r.source === 'caller' ? 'Entered for a caller' : 'Entered for a walk-up resident'}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[var(--line)]">
                    <SelectInput
                      aria-label={`Choose a vehicle for ${r.id}`}
                      className="u-input w-auto min-w-[190px]"
                      value={assignChoice[r.id] || freeVehicles[0]?.id || ''}
                      onChange={(e) => setAssignChoice({ ...assignChoice, [r.id]: e.target.value })}
                    >
                      {freeVehicles.map((v) => <option key={v.id} value={v.id}>{v.label} · {v.driver}</option>)}
                      {freeVehicles.length === 0 && <option value="">No free vehicle</option>}
                    </SelectInput>
                    <Button onClick={() => assign(r.id)}>Assign vehicle</Button>
                    <Button variant="quiet" onClick={() => { setSelected(r.id); showToast(`${r.id} left for drivers to accept.`) }}>Leave for drivers</Button>
                    <Button variant="quiet" onClick={() => { updateRequest(r.id, { status: 'expired' }); showToast(`${r.id} marked as no response.`) }}>No response</Button>
                    <Button variant="quiet" onClick={() => { updateRequest(r.id, { status: 'cancelled' }); showToast(`${r.id} cancelled.`) }}><X size={16} /> Cancel</Button>
                  </div>
                  {selected === r.id && <div className="mt-3 text-[14px] font-semibold text-[var(--green)]">Waiting for a driver to accept this request.</div>}
                </Card>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <SubHeading>Vehicles</SubHeading>
            <span className="text-[14px] text-[var(--muted)]">Okadas are records only</span>
          </div>
          <Card className="divide-y divide-[var(--line)]">
            {vehicles.filter((v) => !v.recordsOnly).map((v) => (
              <div key={v.id} className="p-4">
                <div className="flex items-center gap-3">
                  <span className="u-vehicle-badge small"><Bus size={18} /></span>
                  <div className="min-w-0"><div className="font-bold text-[16px]">{v.label}</div><div className="text-[14px] text-[var(--muted)]">{v.driver} · {v.seats} seats</div></div>
                  <div className="ml-auto"><StatusChip status={v.status} /></div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {v.zones.map((z) => <Chip key={z} tone="grey">{z}</Chip>)}
                </div>
              </div>
            ))}
          </Card>

          <Card className="p-5 mt-4">
            <Eyebrow>Exceptions</Eyebrow>
            <p className="text-[15px] text-[var(--muted)] mt-2">Handle no response, a cancellation, or a vehicle breaking down without losing the request.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Button variant="secondary" onClick={() => showToast('Breakdown recorded. The vehicle is marked offline and its requests stay in the queue.')}><Wrench size={17} /> Report a breakdown</Button>
              <Button variant="quiet" onClick={() => setConflict(true)}>Two dispatchers, one request</Button>
            </div>
          </Card>

          <Panel className="p-5 mt-4">
            <div className="flex items-center gap-2 font-bold text-[15px]"><ShieldCheck size={18} className="text-[var(--blue)]" /> Human help stays open</div>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Residents without a smartphone are a normal path, not a workaround. Enter their request here and it joins the same queue.</p>
            <Link to="/dispatch/create" className="u-text-link font-bold inline-flex items-center gap-2 mt-3">Create request for a caller <ArrowRight size={16} /></Link>
          </Panel>
        </div>
      </div>
    </DashboardLayout>
  )
}

export function DispatchCreate() {
  const { createCallerRequest, showToast } = useDemo()
  const navigate = useNavigate()
  const [source, setSource] = useState<'caller' | 'walk-up'>('caller')
  const [pickup, setPickup] = useState('Main Gate')
  const [destination, setDestination] = useState('Market Junction')
  const [vehicleType, setVehicleType] = useState<'Bus' | 'Keke'>('Bus')
  const [passengers, setPassengers] = useState(1)

  const submit = () => {
    createCallerRequest({ pickup, destination, vehicleType, passengers, source })
    showToast('Request added for a caller. It is now in the queue.')
    navigate('/dispatch')
  }

  return (
    <DashboardLayout
      title="Create request for a caller"
      subtitle="A short form for residents who phone in or walk up. Only what is needed: where from, where to, how many people."
      nav={nav}
      aside={<DispatchAside />}
    >
      <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-5 items-start">
        <Card className="p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-6"><Phone size={20} className="text-[var(--blue)]" /><SubHeading>Assisted request</SubHeading></div>
          <div className="space-y-5">
            <Field label="How did the resident reach you?" htmlFor="source">
              <SelectInput id="source" value={source} onChange={(e) => setSource(e.target.value as 'caller' | 'walk-up')}>
                <option value="caller">Phone call</option>
                <option value="walk-up">Walk-up at the stop</option>
              </SelectInput>
            </Field>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Pickup point" htmlFor="pickup">
                <SelectInput id="pickup" value={pickup} onChange={(e) => setPickup(e.target.value)}>
                  {PICKUP_POINTS.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                </SelectInput>
              </Field>
              <Field label="Destination" htmlFor="destination">
                <SelectInput id="destination" value={destination} onChange={(e) => setDestination(e.target.value)}>
                  {DESTINATIONS.filter((d) => d.name !== pickup).map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
                </SelectInput>
              </Field>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Vehicle" htmlFor="vtype">
                <SelectInput id="vtype" value={vehicleType} onChange={(e) => setVehicleType(e.target.value as 'Bus' | 'Keke')}>
                  <option value="Bus">Bus</option><option value="Keke">Keke</option>
                </SelectInput>
              </Field>
              <Field label="Passengers" htmlFor="passengers">
                <TextInput id="passengers" type="number" inputMode="numeric" min={1} max={vehicleType === 'Bus' ? 7 : 3} value={passengers} onChange={(e) => setPassengers(Math.max(1, Math.min(vehicleType === 'Bus' ? 7 : 3, Number(e.target.value) || 1)))} />
              </Field>
            </div>
            <Banner tone="blue" icon={<Info size={19} />}>No name or other passenger details are needed. The request joins the same queue as requests from the app.</Banner>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" onClick={submit}>Add request to queue <ArrowRight size={19} /></Button>
              <Link to="/dispatch" className="u-btn u-btn-secondary u-btn-lg">Back to queue</Link>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Panel className="p-5">
            <Eyebrow>Inclusion</Eyebrow>
            <h2 className="u-serif text-[24px] font-semibold mt-2">A normal path</h2>
            <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Some residents have no smartphone. Their request is entered here and treated exactly like any other request. The dispatcher can also call them back with the outcome.</p>
          </Panel>
          <Card className="p-5">
            <Eyebrow>Review</Eyebrow>
            <div className="mt-2">
              <KeyValue k="From" v={source === 'caller' ? 'Phone call' : 'Walk-up'} />
              <KeyValue k="Pickup" v={pickup} />
              <KeyValue k="Destination" v={destination} />
              <KeyValue k="Vehicle" v={vehicleType} />
              <KeyValue k="Passengers" v={passengers} />
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2 font-bold text-[15px]"><CheckCircle2 size={18} className="text-[var(--green)]" /> What happens next</div>
            <p className="text-[15px] text-[var(--muted)] mt-2">The request appears at the bottom of the queue with “Entered for a caller”. A driver can accept it, or you can assign a vehicle.</p>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

export function DispatchNotices() {
  const { notices, publishNotice, toggleNotice, showToast } = useDemo()
  const [kind, setKind] = useState<'flood' | 'hours' | 'pickup'>('flood')
  const [title, setTitle] = useState('Flooding on Church Road')
  const [body, setBody] = useState('Flooding on Church Road. Some pickups are unavailable.')
  const [point, setPoint] = useState('Church Road')

  const publish = () => {
    publishNotice({ kind, title: title.trim() || 'Service notice', body: body.trim() || 'Please call the dispatcher for details.' })
    showToast('Notice published. Residents will see it on their start screen.')
  }

  return (
    <DashboardLayout
      title="Publish a service notice"
      subtitle="Send a short, plain-English notice about extended hours, a flooded route or a closed pickup point."
      nav={nav}
      aside={<DispatchAside />}
    >
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5 items-start">
        <Card className="p-6 sm:p-8">
          <SubHeading>New notice</SubHeading>
          <div className="space-y-5 mt-5">
            <Field label="What is it about?" htmlFor="kind">
              <SelectInput id="kind" value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
                <option value="flood">Flooding on a route</option>
                <option value="hours">Extended hours</option>
                <option value="pickup">Closed pickup point</option>
              </SelectInput>
            </Field>
            <Field label="Short heading" htmlFor="title">
              <TextInput id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </Field>
            <Field label="What residents need to know" htmlFor="body" hint="One or two short sentences. Sentence case, no jargon.">
              <TextInput id="body" value={body} onChange={(e) => setBody(e.target.value)} />
            </Field>
            <Field label="Affected pickup point" htmlFor="point">
              <SelectInput id="point" value={point} onChange={(e) => setPoint(e.target.value)}>
                {PICKUP_POINTS.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
              </SelectInput>
            </Field>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" onClick={publish}><Bell size={18} /> Publish notice</Button>
              <Link to="/resident/notices" className="u-btn u-btn-secondary u-btn-lg">Preview on a phone</Link>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Panel className="p-5">
            <Eyebrow>Preview</Eyebrow>
            <div className="u-banner u-banner-amber mt-3">
              <div className="flex gap-3"><Bell size={20} className="shrink-0" /><div><div className="font-bold">Service notice · {title}</div><div className="text-[15px] mt-1">{body}</div></div></div>
            </div>
            <p className="text-[14px] text-[var(--muted)] mt-3">Affected point: <strong>{point}</strong>. Notices appear on the resident start screen and notices page.</p>
          </Panel>
          <Card className="p-5">
            <SubHeading>Published notices</SubHeading>
            <div className="mt-3 space-y-3">
              {notices.map((n) => (
                <div key={n.id} className="flex gap-3 items-start py-3 border-b border-[var(--line)] last:border-0">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><span className="font-bold text-[15px]">{n.title}</span>{n.active && <Chip tone="amber">Active now</Chip>}</div>
                    <div className="text-[14px] text-[var(--muted)] mt-1">{n.body}</div>
                    <div className="text-[13px] text-[var(--muted)] mt-1">{n.time}</div>
                  </div>
                  <button className="u-text-link text-[14px] font-bold shrink-0" onClick={() => { toggleNotice(n.id); showToast(n.active ? 'Notice turned off.' : 'Notice shown to residents.') }}>{n.active ? 'Turn off' : 'Show'}</button>
                </div>
              ))}
            </div>
          </Card>
          <Link to="/management/notices" className="u-text-link font-bold inline-flex items-center gap-2">Management notice review <ArrowRight size={16} /></Link>
        </div>
      </div>
    </DashboardLayout>
  )
}
