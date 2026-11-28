import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle, ArrowLeft, ArrowRight, BellRing, Bus, Check, CheckCircle2, Clock,
  MapPin, Navigation, Printer, ShieldCheck, Users, WifiOff, X,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import { VEHICLES } from '../lib/data'
import { ConnectionBanner, PhoneLayout, type FlowStep } from '../components/Shell'
import { HourBars } from '../components/Charts'
import {
  Banner, Button, Card, Chip, EmptyState, Eyebrow, Field, KeyValue, Panel,
  SelectInput, StatusChip, TextInput, Toggle,
} from '../components/ui'

const steps: FlowStep[] = [
  { label: 'Sign in and go online', path: '/driver' },
  { label: 'Incoming request', path: '/driver/requests' },
  { label: 'Active trip', path: '/driver/trip' },
  { label: 'My day', path: '/driver/day' },
]

function Notes({ children }: { children: ReactNode }) {
  return (
    <Card className="p-4">
      <div className="font-bold text-[15px] mb-2">What to notice</div>
      <div className="text-[14px] leading-relaxed text-[var(--muted)]">{children}</div>
      <div className="mt-4 pt-3 border-t border-[var(--line)] text-[14px] leading-relaxed text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Privacy:</strong> Your trips are seen by the dispatcher and this vehicle’s owner only.
      </div>
    </Card>
  )
}

function DriverHeader({ back, title }: { back?: string; title: string }) {
  const { driver, toggleOnline } = useDemo()
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3">
        {back && <Link to={back} className="u-icon-btn" aria-label="Go back"><ArrowLeft size={20} /></Link>}
        <div className="font-bold text-[17px]">{title}</div>
        <button onClick={toggleOnline} className={`u-online-toggle ml-auto ${driver.online ? 'is-online' : ''}`} aria-pressed={driver.online}>
          <span className="u-online-dot" /> {driver.online ? 'Online' : 'Offline'}
        </button>
      </div>
    </div>
  )
}

function playAlert() {
  try { navigator.vibrate?.(180) } catch { /* vibration is best effort */ }
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (Ctx) {
      const ctx = new Ctx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain); gain.connect(ctx.destination)
      osc.frequency.value = 660
      gain.gain.setValueAtTime(0.06, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35)
      osc.start(); osc.stop(ctx.currentTime + 0.35)
    }
  } catch { /* sound is best effort */ }
}

export function DriverStart() {
  const { driver, signInDriver, selectDriverVehicle, toggleOnline, approvedDrivers, showToast } = useDemo()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('08023456789')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const approved = (approvedDrivers[driver.vehicleId] || []).includes('Musa')
  const vehicle = VEHICLES.find((v) => v.id === driver.vehicleId)

  const signIn = () => {
    if (pin !== '1234') { setError('For this concept, use PIN 1234.'); return }
    setError(''); signInDriver(); showToast('Signed in. Choose your vehicle, then go online.')
  }

  return (
    <PhoneLayout title="D1 · Go online and choose vehicle" steps={steps} current={0} notes={<Notes>A clear online and offline switch is always visible. A driver chooses only from vehicles they are approved for. Large buttons and short words suit short glances while driving.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <DriverHeader title="Driver" />
        <h1 className="u-serif text-[32px] font-semibold leading-tight">Good morning, Musa</h1>
        <p className="text-[16px] text-[var(--muted)] mt-2">One tap to accept, one next action at a time.</p>

        {!driver.signedIn ? (
          <div className="mt-6 space-y-5">
            <Eyebrow>Sign in</Eyebrow>
            <Field label="Phone number" htmlFor="d-phone">
              <TextInput id="d-phone" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </Field>
            <Field label="PIN" htmlFor="d-pin" hint="For this concept, use 1234.">
              <TextInput id="d-pin" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => { setPin(e.target.value); setError('') }} placeholder="4-digit PIN" />
            </Field>
            {error && <Banner tone="red" icon={<AlertCircle size={19} />}>{error}</Banner>}
            <Button variant="primary" size="lg" className="w-full" onClick={signIn}>Sign in <ArrowRight size={19} /></Button>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <Field label="Vehicle I am driving today" htmlFor="d-vehicle" hint="Only vehicles you are approved for can go online.">
              <SelectInput id="d-vehicle" value={driver.vehicleId} onChange={(e) => selectDriverVehicle(e.target.value)}>
                {VEHICLES.filter((v) => !v.recordsOnly).map((v) => <option key={v.id} value={v.id}>{v.label} · {v.driver}</option>)}
              </SelectInput>
            </Field>
            {!approved && (
              <Banner tone="red" title="Not approved for this vehicle" icon={<AlertCircle size={20} />}>
                You are not approved for this vehicle. Please choose another one.
                <div className="mt-3"><Button variant="danger" onClick={() => selectDriverVehicle('bus-04')}>Choose Bus 04 instead</Button></div>
              </Banner>
            )}
            {approved && vehicle && (
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <span className="u-vehicle-badge"><Bus size={22} /></span>
                  <div><div className="font-bold text-[17px]">{vehicle.label}</div><div className="text-[14px] text-[var(--muted)]">{vehicle.seats} seats · {vehicle.zones.includes('Estate A') ? 'community-wide' : vehicle.zones[0] + ' only'}</div></div>
                  <StatusChip status="free" />
                </div>
              </Card>
            )}
            <Card className="p-4">
              <Toggle
                checked={driver.online} onChange={() => toggleOnline()}
                label={driver.online ? 'You are online' : 'Go online'}
                description={driver.online ? 'Requests can reach you now.' : 'Turn this on when you are ready for requests.'}
                disabled={!approved}
              />
            </Card>
            {driver.tripStage !== 'none' && driver.tripStage !== 'completed' && !driver.online && (
              <Banner tone="amber" icon={<AlertCircle size={19} />}>You have an active trip. Finish it before ending your shift.</Banner>
            )}
            <Button variant="primary" size="lg" className="w-full" disabled={!driver.online} onClick={() => navigate('/driver/requests')}>See incoming requests <ArrowRight size={19} /></Button>
            <Link to="/driver/day" className="u-text-link font-bold text-[15px] inline-flex items-center gap-2">See my day summary <ArrowRight size={16} /></Link>
          </div>
        )}

        <Panel className="p-4 mt-7">
          <div className="flex items-center gap-2 font-bold text-[15px]"><ShieldCheck size={18} className="text-[var(--blue)]" /> Who sees your trips</div>
          <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Your trips are seen by the dispatcher and this vehicle’s owner only. No other driver’s trips appear here.</p>
        </Panel>
      </div>
    </PhoneLayout>
  )
}

export function DriverRequests() {
  const { driver, queue, acceptRequest, markRequestTaken, toggleAlert, showToast } = useDemo()
  const navigate = useNavigate()
  const [declined, setDeclined] = useState(false)
  const [expired, setExpired] = useState(false)
  const request = queue.find((r) => r.status === 'requested') || queue[0]

  const accept = () => {
    if (!request) return
    acceptRequest(request.id, driver.vehicleId, 'Musa')
    showToast('Request accepted. Open the trip view.')
    navigate('/driver/trip')
  }

  return (
    <PhoneLayout title="D2 · Incoming request" steps={steps} current={1} notes={<Notes>One large card: pickup, destination, passengers and how long the passenger has waited. Accept and decline are large enough for a glance. A sound or vibration alerts the driver.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <DriverHeader back="/driver" title="Incoming request" />
        {!driver.online && <Banner tone="amber" icon={<AlertCircle size={19} />}>You are offline. <Link to="/driver" className="u-text-link font-bold">Go online</Link> to receive requests.</Banner>}

        <div className="flex items-center justify-between gap-2 mt-2">
          <Chip tone={driver.alertOn ? 'green' : 'grey'} icon={<BellRing size={14} />}>{driver.alertOn ? 'Sound and vibration on' : 'Alert off'}</Chip>
          <button className="u-text-link text-[14px] font-bold" onClick={() => { toggleAlert(); if (!driver.alertOn) playAlert() }}>{driver.alertOn ? 'Turn off' : 'Turn on'}</button>
        </div>

        {driver.requestTaken ? (
          <Card className="p-6 mt-5 text-center">
            <Clock size={30} className="mx-auto text-[var(--amber)]" />
            <h1 className="u-serif text-[26px] font-semibold mt-3">This request was taken by another driver.</h1>
            <p className="text-[16px] text-[var(--muted)] mt-2">We will show the next one when it arrives.</p>
            <Button variant="primary" size="lg" className="w-full mt-5" onClick={() => { markRequestTaken(); showToast('Showing the next request.') }}>Show next request</Button>
          </Card>
        ) : declined ? (
          <Card className="p-6 mt-5 text-center">
            <X size={30} className="mx-auto text-[var(--muted)]" />
            <h1 className="u-serif text-[26px] font-semibold mt-3">Request declined</h1>
            <p className="text-[16px] text-[var(--muted)] mt-2">Waiting for the next request.</p>
            <Button variant="primary" size="lg" className="w-full mt-5" onClick={() => { setDeclined(false); playAlert() }}>Show next request</Button>
          </Card>
        ) : expired ? (
          <Card className="p-6 mt-5 text-center">
            <Clock size={30} className="mx-auto text-[var(--amber)]" />
            <h1 className="u-serif text-[26px] font-semibold mt-3">This request has expired</h1>
            <p className="text-[16px] text-[var(--muted)] mt-2">No response was recorded. The dispatcher has been told.</p>
            <Button variant="primary" size="lg" className="w-full mt-5" onClick={() => setExpired(false)}>Show next request</Button>
          </Card>
        ) : request ? (
          <Card className="p-5 mt-5 u-incoming">
            <div className="flex items-center justify-between">
              <Chip tone="blue" icon={<BellRing size={14} />}>New request</Chip>
              <span className="text-[14px] font-bold text-[var(--amber)] flex items-center gap-1"><Clock size={15} /> Waiting {Math.max(1, request.waitMinutes)} min</span>
            </div>
            <h1 className="u-serif text-[30px] font-semibold mt-4 leading-tight">{request.pickup}</h1>
            <div className="flex items-center gap-2 text-[16px] text-[var(--muted)] mt-1"><ArrowRight size={17} /> {request.destination}</div>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="u-panel p-3"><Users size={19} className="text-[var(--blue)]" /><div className="font-bold text-[18px] mt-1">{request.passengers}</div><div className="text-[13px] text-[var(--muted)]">{request.passengers === 1 ? 'passenger' : 'passengers'}</div></div>
              <div className="u-panel p-3"><Bus size={19} className="text-[var(--blue)]" /><div className="font-bold text-[18px] mt-1">{request.vehicleType}</div><div className="text-[13px] text-[var(--muted)]">vehicle requested</div></div>
            </div>
            <div className="mt-5 space-y-3">
              <Button variant="primary" size="lg" className="w-full" onClick={accept}><Check size={21} /> Accept request</Button>
              <Button variant="secondary" size="lg" className="w-full" onClick={() => setDeclined(true)}><X size={20} /> Decline</Button>
            </div>
          </Card>
        ) : (
          <EmptyState title="No requests waiting" body="When a request arrives it will appear here as one large card." />
        )}

        <div className="u-panel p-4 mt-5 no-print">
          <div className="u-label mb-2">For the demo</div>
          <div className="flex flex-wrap gap-2">
            <button className="u-mini-chip" onClick={playAlert}>Play alert</button>
            <button className="u-mini-chip" onClick={markRequestTaken}>Taken by another driver</button>
            <button className="u-mini-chip" onClick={() => setExpired(true)}>Request expires</button>
          </div>
        </div>
        <Link to="/driver/trip" className="u-text-link font-bold text-[15px] inline-flex items-center gap-2 mt-5">Open active trip <ArrowRight size={16} /></Link>
      </div>
    </PhoneLayout>
  )
}

export function DriverTrip() {
  const { driver, resident, scenario, acceptRequest, advanceTrip, addSharedPassengers, toggleOnline, showToast } = useDemo()
  const navigate = useNavigate()
  const stage = driver.tripStage

  if (stage === 'none') {
    return (
      <PhoneLayout title="D3 · Active trip" steps={steps} current={2} notes={<Notes>One next action at a time: arrived, passengers on board, completed. A shared journey suggestion appears without showing other passengers’ details.</Notes>}>
        <div className="p-5">
          <ConnectionBanner />
          <DriverHeader back="/driver/requests" title="Active trip" />
          <EmptyState title="No active trip" body="Open a sample trip to see the three simple steps a driver takes." action={<Button onClick={() => acceptRequest(resident?.id || 'R-1042', driver.vehicleId, 'Musa')}>Open a sample trip</Button>} />
        </div>
      </PhoneLayout>
    )
  }

  const nextLabel = stage === 'accepted' ? 'I have arrived' : stage === 'arrived' ? 'Passengers on board' : stage === 'on-board' ? 'Complete trip' : 'Trip completed'
  const pickup = resident?.pickup || 'Market Junction'
  const destination = resident?.destination || 'Main Gate'

  return (
    <PhoneLayout title="D3 · Active trip, including a shared pickup" steps={steps} current={2} notes={<Notes>One next action at a time keeps the screen safe for short glances. On a weak network the last known state stays visible and actions are queued.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <DriverHeader back="/driver/requests" title="Active trip" />
        <div className="flex items-center gap-2 flex-wrap">
          <StatusChip status={stage === 'completed' ? 'completed' : stage === 'accepted' ? 'accepted' : stage === 'arrived' ? 'arrived' : 'on-board'} />
          {scenario === 'weak-connection' && <Chip tone="red" icon={<WifiOff size={14} />}>Actions queued</Chip>}
        </div>

        <Card className="p-5 mt-4">
          <div className="u-label">Pickup</div>
          <div className="flex items-center gap-2 text-[22px] font-bold mt-1"><MapPin size={20} className="text-[var(--blue)]" /> {pickup}</div>
          <div className="flex items-center gap-2 text-[17px] text-[var(--muted)] mt-3"><Navigation size={18} /> {destination}</div>
          <div className="mt-4 pt-4 border-t border-[var(--line)]">
            <KeyValue k="Vehicle" v={driver.vehicleId === 'bus-04' ? 'Bus 04' : driver.vehicleId} />
            <KeyValue k="Passengers" v={driver.sharedAdded ? '3, including a shared pickup' : resident?.passengers || 2} />
          </div>
        </Card>

        {scenario === 'weak-connection' && (
          <Banner tone="red" icon={<WifiOff size={19} />}>Last known state shown. Your actions will send when you are back online.</Banner>
        )}

        {!driver.sharedAdded && stage !== 'completed' && (
          <Card className="p-4 mt-4 u-share-card">
            <div className="flex items-start gap-3">
              <span className="u-share-icon"><Users size={20} /></span>
              <div className="flex-1">
                <div className="font-bold text-[16px]">2 more passengers are going the same way. Add them?</div>
                <p className="text-[14px] text-[var(--muted)] mt-1">Same pickup and direction. No other passenger’s details are shown.</p>
                <div className="flex gap-2 mt-3">
                  <Button variant="primary" onClick={() => { addSharedPassengers(); showToast('Shared pickup added.') }}>Add them</Button>
                  <Button variant="quiet" onClick={() => { addSharedPassengers(); showToast('Suggestion ignored.') }}>Ignore</Button>
                </div>
              </div>
            </div>
          </Card>
        )}
        {driver.sharedAdded && <Banner tone="green" icon={<CheckCircle2 size={19} />}>Shared pickup added. 3 passengers on this trip.</Banner>}

        <div className="mt-5">
          {stage !== 'completed' ? (
            <Button variant="primary" size="lg" className="w-full" onClick={advanceTrip}><Check size={21} /> {nextLabel}</Button>
          ) : (
            <Card className="p-5 text-center u-status-green">
              <CheckCircle2 size={30} className="mx-auto text-[var(--green)]" />
              <h2 className="u-serif text-[26px] font-semibold mt-2">Trip completed</h2>
              <p className="text-[15px] text-[var(--muted)] mt-1">It has been added to your day summary.</p>
              <Link to="/driver/day" className="u-btn u-btn-primary u-btn-lg w-full mt-4">See my day</Link>
            </Card>
          )}
        </div>

        {!driver.online && stage !== 'completed' && <Banner tone="amber" icon={<AlertCircle size={19} />}>You went offline with an active trip. Finish the trip before ending your shift. <button className="u-text-link font-bold" onClick={toggleOnline}>Go back online</button></Banner>}

        <Panel className="p-4 mt-5">
          <div className="flex items-center gap-2 font-bold text-[15px]"><ShieldCheck size={18} className="text-[var(--blue)]" /> Who sees this trip</div>
          <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Your trips are seen by the dispatcher and this vehicle’s owner only.</p>
        </Panel>
        <button className="u-text-link text-[14px] font-bold mt-4" onClick={() => navigate('/driver/requests')}>Back to incoming requests</button>
      </div>
    </PhoneLayout>
  )
}

export function DriverDay() {
  const { driver, toggleOnline } = useDemo()
  const trips = [
    { time: '6:35 am', route: 'Main Gate → Market Junction', seats: '5 of 7' },
    { time: '7:10 am', route: 'Market Junction → Main Gate', seats: '7 of 7' },
    { time: '7:48 am', route: 'Main Gate → Clinic Junction', seats: '3 of 7' },
    { time: '8:25 am', route: 'Clinic Junction → Main Gate', seats: '6 of 7' },
    { time: '9:05 am', route: 'Main Gate → Estate A Gate', seats: '4 of 7' },
    { time: '9:40 am', route: 'Estate A Gate → Main Gate', seats: '7 of 7' },
  ]
  return (
    <PhoneLayout title="D4 · My day summary" steps={steps} current={3} notes={<Notes>A simple personal record: only my own trips, busy hours and shared pickups. No other driver’s information and no money information appear here.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <DriverHeader back="/driver/trip" title="My day" />
        <h1 className="u-serif text-[32px] font-semibold">Today, in short</h1>
        <p className="text-[16px] text-[var(--muted)] mt-1">Tuesday · Bus 04 · Musa</p>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <Card className="p-4"><div className="text-[14px] text-[var(--muted)] font-semibold">My trips</div><div className="u-serif text-[36px] font-semibold">6</div></Card>
          <Card className="p-4"><div className="text-[14px] text-[var(--muted)] font-semibold">Shared pickups</div><div className="u-serif text-[36px] font-semibold">2</div></Card>
        </div>

        <Card className="p-4 mt-4">
          <div className="font-bold text-[16px] mb-3">Busy and quiet hours</div>
          <HourBars values={[2, 5, 7, 8, 6, 3, 2, 4, 5, 3, 1, 0]} />
          <p className="text-[14px] text-[var(--muted)] mt-3">Busiest between 7am and 9am, as expected.</p>
        </Card>

        <Card className="p-4 mt-4">
          <Eyebrow>My trips today</Eyebrow>
          <div className="mt-2">
            {trips.map((t) => (
              <div key={t.time} className="flex gap-3 py-3 border-b border-[var(--line)] last:border-0">
                <span className="text-[14px] font-bold text-[var(--blue-dark)] w-[70px] shrink-0">{t.time}</span>
                <div className="min-w-0 flex-1"><div className="text-[15px] font-semibold">{t.route}</div><div className="text-[13px] text-[var(--muted)]">{t.seats} seats used</div></div>
              </div>
            ))}
          </div>
        </Card>

        <Panel className="p-4 mt-4">
          <div className="flex items-center gap-2 font-bold text-[15px]"><ShieldCheck size={18} className="text-[var(--blue)]" /> Only my trips</div>
          <p className="text-[15px] text-[var(--muted)] mt-2 leading-relaxed">Your trips are seen by the dispatcher and this vehicle’s owner only.</p>
        </Panel>

        <Button variant={driver.online ? 'secondary' : 'primary'} size="lg" className="w-full mt-5" onClick={toggleOnline}>{driver.online ? 'End my shift' : 'Go back online'}</Button>
        <Link to="/driver" className="u-text-link font-bold text-[15px] inline-flex items-center gap-2 mt-4">Back to driver start <ArrowRight size={16} /></Link>
        <div className="mt-5"><Link to="/owner" className="u-text-link text-[14px] font-bold">See how the owner views this fleet →</Link></div>
        <div className="mt-3"><button className="u-btn u-btn-quiet w-full" onClick={() => window.print()}><Printer size={17} /> Print this summary</button></div>
      </div>
    </PhoneLayout>
  )
}
