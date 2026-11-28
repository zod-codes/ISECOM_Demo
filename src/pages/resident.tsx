import { useEffect, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AlertCircle, ArrowLeft, ArrowRight, Bell, Bus, Check, CheckCircle2, ChevronRight,
  Clock, Info, MapPin, Minus, Navigation, Phone, Plus, ShieldCheck, Users,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import {
  DESTINATIONS, PICKUP_POINTS, SCENARIO_LABELS, destinationByName, pickupByName,
  type Scenario,
} from '../lib/data'
import { ActiveNoticeStrip, ConnectionBanner, PhoneLayout, type FlowStep } from '../components/Shell'
import SchematicMap from '../components/SchematicMap'
import {
  Banner, Button, CallDispatcherBar, Card, Chip, EmptyState, Eyebrow, Field,
  KeyValue, Panel, SelectInput, StatusChip, StepIndicator, SubHeading, TextInput, Toggle,
} from '../components/ui'

const steps: FlowStep[] = [
  { label: 'Start', path: '/resident' },
  { label: 'Vehicle and pickup', path: '/resident/request' },
  { label: 'Destination and review', path: '/resident/review' },
  { label: 'Request status', path: '/resident/status' },
  { label: 'Service notices', path: '/resident/notices' },
]

function StateSwitcher() {
  const { scenario, setScenario } = useDemo()
  const options: Scenario[] = ['normal', 'still-looking', 'no-vehicle', 'outside-hours', 'weak-connection', 'flood', 'extended-hours']
  return (
    <div className="mt-4">
      <div className="u-label mb-2">Try a state</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((s) => (
          <button key={s} onClick={() => setScenario(s)} className={`u-mini-chip ${scenario === s ? 'is-active' : ''}`}>{SCENARIO_LABELS[s]}</button>
        ))}
      </div>
    </div>
  )
}

function Notes({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-3">
      <Card className="p-4">
        <div className="font-bold text-[15px] mb-2">What to notice</div>
        <div className="text-[14px] leading-relaxed text-[var(--muted)]">{children}</div>
      </Card>
      <Card className="p-4">
        <div className="font-bold text-[15px] mb-2">Always available</div>
        <div className="text-[14px] leading-relaxed text-[var(--muted)]">“Call the dispatcher” stays on every resident screen. A person can enter a request for someone without a smartphone.</div>
        <StateSwitcher />
      </Card>
    </div>
  )
}

function ResidentHeader({ back, title }: { back?: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      {back && <Link to={back} className="u-icon-btn" aria-label="Go back"><ArrowLeft size={20} /></Link>}
      <div className="font-bold text-[17px]">{title}</div>
      <Link to="/resident/notices" className="ml-auto u-icon-btn" aria-label="Service notices"><Bell size={19} /></Link>
    </div>
  )
}

export function ResidentStart() {
  const { scenario, notices } = useDemo()
  const outside = scenario === 'outside-hours'
  const active = notices.filter((n) => n.active)
  return (
    <PhoneLayout title="Start screen" steps={steps} current={0} notes={<Notes>One clear action: “Request a ride”. No sign-in, no menu to learn, and no free-form typing. The screen works in bright sun with strong contrast and 56 px buttons.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <ActiveNoticeStrip />
        <div className="pt-3">
          <div className="u-label">Good morning</div>
          <h1 className="u-serif text-[34px] leading-[1.1] font-semibold mt-2">Where are you going?</h1>
          <p className="text-[16px] text-[var(--muted)] mt-2 leading-relaxed">Request a bus or keke from an approved pickup point. We will tell you honestly what happens next.</p>
        </div>

        {outside && (
          <Banner tone="red" title="Service has ended for tonight" icon={<Clock size={20} />}>
            Service has ended for tonight. It normally runs until about 10pm. You can still call the dispatcher.
          </Banner>
        )}

        <div className="mt-7 space-y-3">
          <Link to={outside ? '#' : '/resident/request'} onClick={(e) => outside && e.preventDefault()} className={`u-btn u-btn-primary u-btn-lg w-full ${outside ? 'opacity-50 pointer-events-none' : ''}`}>
            <Navigation size={20} /> Request a ride
          </Link>
          <CallDispatcherBar />
        </div>

        <Panel className="p-4 mt-7">
          <div className="font-bold text-[15px] mb-3">How it works</div>
          <div className="space-y-3">
            {[
              ['1', 'Choose a vehicle and an approved pickup point'],
              ['2', 'Tell us your destination and how many people'],
              ['3', 'Follow the status until you are on board'],
            ].map(([n, t]) => (
              <div key={n} className="flex gap-3 items-center text-[15px]">
                <span className="u-num">{n}</span><span>{t}</span>
              </div>
            ))}
          </div>
        </Panel>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Card className="p-4">
            <Clock size={19} className="text-[var(--blue)]" />
            <div className="font-bold text-[15px] mt-2">Service today</div>
            <div className="text-[14px] text-[var(--muted)] mt-1">6am to about 10pm</div>
          </Card>
          <Card className="p-4">
            <ShieldCheck size={19} className="text-[var(--blue)]" />
            <div className="font-bold text-[15px] mt-2">Nothing to install</div>
            <div className="text-[14px] text-[var(--muted)] mt-1">Opens in your browser</div>
          </Card>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Link to="/resident/notices" className="u-text-link font-bold text-[15px] inline-flex items-center gap-1">Service notices {active.length > 0 && <span className="u-badge-count">{active.length}</span>} <ChevronRight size={16} /></Link>
          <span className="text-[13px] text-[var(--muted)]">Money is not handled in this app.</span>
        </div>
      </div>
    </PhoneLayout>
  )
}

export function ResidentRequest() {
  const { draft, setDraft, setScenario } = useDemo()
  const navigate = useNavigate()
  const pickupZone = pickupByName(draft.pickup)?.zone ?? 'Community'
  const estateOnly = pickupZone !== 'Community' && draft.vehicleType === 'Keke'

  const choosePickup = (id: string) => {
    const p = PICKUP_POINTS.find((x) => x.id === id)
    if (!p) return
    setDraft({ pickup: p.name })
  }

  return (
    <PhoneLayout title="R1 · Choose vehicle and pickup point" steps={steps} current={1} notes={
      <Notes>
        Only valid options appear. Buses serve the whole community. Some kekes are estate-specific. Okadas are not requestable in this concept. Pickup points come from an approved list, with the nearest one highlighted — no free-form pins.
        <div className="mt-3">
          <button className="u-text-link font-bold text-[13px]" onClick={() => { setDraft({ pickup: 'Estate A Gate', vehicleType: 'Keke', destination: 'Main Gate' }); setScenario('normal'); navigate('/resident/review') }}>Try an invalid combination →</button>
        </div>
      </Notes>
    }>
      <div className="p-5">
        <ConnectionBanner />
        <ActiveNoticeStrip />
        <ResidentHeader back="/resident" title="Request a ride" />
        <StepIndicator steps={['Choose', 'Review', 'Requested']} current={0} />

        <div className="mt-7">
          <SubHeading>1. Choose a vehicle</SubHeading>
          <p className="text-[15px] text-[var(--muted)] mt-1">Only vehicles that can serve your pickup are shown.</p>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {(['Bus', 'Keke'] as const).map((t) => (
              <button key={t} onClick={() => setDraft({ vehicleType: t })} className={`u-choice ${draft.vehicleType === t ? 'is-active' : ''}`} aria-pressed={draft.vehicleType === t}>
                {t === 'Bus' ? <Bus size={26} /> : <Users size={26} />}
                <span className="font-bold text-[17px] mt-2 block">{t}</span>
                <span className="text-[13px] text-[var(--muted)] block mt-0.5">{t === 'Bus' ? '7 seats · community-wide' : estateOnly ? `3 seats · ${pickupZone} only` : '3 seats · community'}</span>
                {draft.vehicleType === t && <span className="u-choice-check"><Check size={14} /></span>}
              </button>
            ))}
          </div>
          {estateOnly && <Banner tone="blue" icon={<Info size={19} />}>This keke serves {pickupZone} only.</Banner>}
        </div>

        <div className="mt-7">
          <SubHeading>2. Choose a pickup point</SubHeading>
          <p className="text-[15px] text-[var(--muted)] mt-1">Approved points only.</p>
          <div className="mt-3 space-y-2">
            {PICKUP_POINTS.map((p) => (
              <button key={p.id} onClick={() => choosePickup(p.id)} className={`u-pick-row ${draft.pickup === p.name ? 'is-active' : ''}`} aria-pressed={draft.pickup === p.name}>
                <span className={`u-radio ${draft.pickup === p.name ? 'is-active' : ''}`} />
                <span className="font-semibold text-[16px]">{p.name}</span>
                {p.nearest && <Chip tone="green" className="ml-auto" icon={<MapPin size={13} />}>Nearest</Chip>}
                {!p.nearest && <span className="ml-auto text-[13px] text-[var(--muted)]">{p.zone}</span>}
              </button>
            ))}
          </div>
          <div className="mt-4"><SchematicMap selected={draft.pickup} onSelect={choosePickup} compact /></div>
        </div>

        <Link to="/resident/review" className="u-btn u-btn-primary u-btn-lg w-full mt-6">Continue <ArrowRight size={19} /></Link>
        <div className="mt-3"><CallDispatcherBar /></div>
      </div>
    </PhoneLayout>
  )
}

export function ResidentReview() {
  const { draft, setDraft, firstUseDone, submitRequest } = useDemo()
  const navigate = useNavigate()
  const pickupZone = pickupByName(draft.pickup)?.zone ?? 'Community'
  const estateOnly = pickupZone !== 'Community' && draft.vehicleType === 'Keke'
  const validDestinations = DESTINATIONS.filter((d) => (estateOnly ? d.zone === pickupZone : d.name !== draft.pickup))
  const invalid = estateOnly && destinationByName(draft.destination)?.zone !== pickupZone
  const maxSeats = draft.vehicleType === 'Bus' ? 7 : 3

  const send = () => {
    if (!firstUseDone) { navigate('/resident/verify'); return }
    submitRequest()
    navigate('/resident/status')
  }

  return (
    <PhoneLayout title="R2 · Destination, passengers and review" steps={steps} current={2} notes={<Notes>Destination comes from an approved list. The review keeps typing to a minimum: one stepper, one yes-or-no question, and a clear summary. First use asks only for a phone number and a short privacy notice.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <ActiveNoticeStrip />
        <ResidentHeader back="/resident/request" title="Review your request" />
        <StepIndicator steps={['Choose', 'Review', 'Requested']} current={1} />

        <div className="mt-7 space-y-6">
          <Field label="3. Where are you going?" htmlFor="destination" hint={estateOnly ? `This keke serves ${pickupZone} only, so only ${pickupZone} destinations are listed.` : 'Choose from the approved destinations.'}>
            <SelectInput id="destination" value={draft.destination} onChange={(e) => setDraft({ destination: e.target.value })}>
              {!validDestinations.some((d) => d.name === draft.destination) && <option value={draft.destination}>{draft.destination}</option>}
              {validDestinations.map((d) => <option key={d.id} value={d.name}>{d.name}</option>)}
            </SelectInput>
          </Field>

          {invalid && (
            <Banner tone="red" title="This vehicle does not serve that estate" icon={<AlertCircle size={20} />}>
              This vehicle does not serve that estate. Please choose another option.
              <div className="mt-3"><Button variant="danger" onClick={() => setDraft({ vehicleType: 'Bus', destination: 'Main Gate' })}>Choose a bus instead</Button></div>
            </Banner>
          )}

          <div>
            <div className="block text-[15px] font-semibold mb-2">4. How many passengers?</div>
            <div className="flex items-center gap-4">
              <button className="u-icon-btn u-step-btn" onClick={() => setDraft({ passengers: Math.max(1, draft.passengers - 1) })} aria-label="Remove a passenger"><Minus size={20} /></button>
              <span className="u-serif text-[34px] font-semibold w-12 text-center">{draft.passengers}</span>
              <button className="u-icon-btn u-step-btn" onClick={() => setDraft({ passengers: Math.min(maxSeats, draft.passengers + 1) })} aria-label="Add a passenger"><Plus size={20} /></button>
              <span className="text-[14px] text-[var(--muted)] ml-auto">Up to {maxSeats} seats</span>
            </div>
          </div>

          <Card className="p-4">
            <Toggle
              checked={draft.share} onChange={(share) => setDraft({ share })}
              label="Happy to share with others going the same way?"
              description="This helps a driver group requests. You will never see another passenger’s details."
            />
          </Card>

          <div>
            <Eyebrow>5. Review</Eyebrow>
            <Card className="mt-2 px-4 py-1">
              <KeyValue k="Vehicle" v={draft.vehicleType} />
              <KeyValue k="Pickup point" v={draft.pickup} />
              <KeyValue k="Destination" v={draft.destination} />
              <KeyValue k="Passengers" v={draft.passengers} />
              <KeyValue k="Happy to share" v={draft.share ? 'Yes' : 'No'} />
            </Card>
          </div>
        </div>

        <Banner tone="grey" icon={<ShieldCheck size={19} />}>We only ask for your phone number so the dispatcher can reach you. No other passenger’s details are shown.</Banner>
        <Button variant="primary" size="lg" className="w-full mt-4" onClick={send} disabled={invalid}>Send my request <ArrowRight size={19} /></Button>
        <div className="mt-3"><CallDispatcherBar /></div>
      </div>
    </PhoneLayout>
  )
}

export function ResidentVerify() {
  const { setFirstUseDone, submitRequest } = useDemo()
  const navigate = useNavigate()
  const [phone, setPhone] = useState('08012345678')
  const [codeSent, setCodeSent] = useState(false)
  const [code, setCode] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')

  const send = () => {
    if (phone.replace(/\D/g, '').length < 10) { setError('Please enter a phone number we can reach.'); return }
    if (code !== '1234') { setError('Enter the code shown above.'); return }
    if (!agreed) { setError('Please read and accept the short notice.'); return }
    setFirstUseDone(true)
    submitRequest()
    navigate('/resident/status')
  }

  return (
    <PhoneLayout title="First use · phone number and privacy notice" steps={steps} current={2} notes={<Notes>First use asks for a phone number and an SMS code, then a short plain-language privacy notice. The numeric keypad opens automatically. For the concept, the code is 1234.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <ResidentHeader back="/resident/review" title="One quick check" />
        <h1 className="u-serif text-[30px] font-semibold mt-1">So we can reach you</h1>
        <p className="text-[16px] text-[var(--muted)] mt-2 leading-relaxed">We only ask for your phone number so the dispatcher can reach you about this request.</p>

        <div className="mt-6 space-y-5">
          <Field label="Phone number" htmlFor="phone">
            <TextInput id="phone" inputMode="numeric" autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError('') }} placeholder="0801 234 5678" />
          </Field>
          {!codeSent ? (
            <Button variant="secondary" size="lg" className="w-full" onClick={() => { setCodeSent(true); setError('') }}>Send me a code</Button>
          ) : (
            <>
              <Banner tone="blue" icon={<Info size={19} />}>A code has been sent. For this concept, use <strong>1234</strong>.</Banner>
              <Field label="SMS code" htmlFor="code">
                <TextInput id="code" inputMode="numeric" value={code} onChange={(e) => { setCode(e.target.value); setError('') }} placeholder="4-digit code" maxLength={4} />
              </Field>
            </>
          )}

          <div className="u-panel p-4">
            <div className="flex items-center gap-2 font-bold text-[16px]"><ShieldCheck size={19} className="text-[var(--blue)]" /> A short notice</div>
            <p className="text-[15px] leading-relaxed mt-2 text-[var(--muted)]">We keep your phone number, pickup point and destination for this request. The dispatcher and your driver see what they need to complete the journey. We do not show your details to other passengers. This is a concept with fictional data.</p>
            <div className="mt-4"><Toggle checked={agreed} onChange={(v) => { setAgreed(v); setError('') }} label="I understand" /></div>
          </div>

          {error && <Banner tone="red" icon={<AlertCircle size={19} />}>{error}</Banner>}
          <button className="u-text-link text-[14px] font-bold" onClick={() => { setPhone('08012345678'); setCodeSent(true); setCode('1234'); setAgreed(true); setError('') }}>Fill demo details for me</button>
          <Button variant="primary" size="lg" className="w-full" onClick={send}>Agree and send request <ArrowRight size={19} /></Button>
        </div>
        <div className="mt-4"><CallDispatcherBar /></div>
      </div>
    </PhoneLayout>
  )
}

export function ResidentStatus({ initialAccepted = false }: { initialAccepted?: boolean }) {
  const { resident, scenario, seedResident, acceptRequest, advanceTrip, cancelResidentRequest, keepWaiting, setScenario, setCallOpen } = useDemo()
  const navigate = useNavigate()
  const [confirmCancel, setConfirmCancel] = useState(false)
  const [cancelledAfterAcceptance, setCancelledAfterAcceptance] = useState(false)

  useEffect(() => { seedResident() }, [])
  useEffect(() => {
    if (initialAccepted && resident && resident.status === 'requested') acceptRequest(resident.id, 'bus-04', 'Musa')
  }, [initialAccepted, resident?.id, resident?.status])

  if (!resident) {
    return (
      <PhoneLayout title="R3 / R4 · Request status" steps={steps} current={3} notes={<Notes>Status is honest. “Requested” never promises a time. “Still looking” and “No vehicle available” are real states, each with a human way out.</Notes>}>
        <div className="p-5">
          <ActiveNoticeStrip />
          <ResidentHeader back="/resident" title="Request status" />
          <EmptyState title="Opening a sample request" body="A fictional request is being placed so you can see waiting, accepted and progress states." action={<Button onClick={seedResident}>Show it now</Button>} />
          <div className="mt-4"><CallDispatcherBar /></div>
        </div>
      </PhoneLayout>
    )
  }

  const s = resident.status
  const stageIndex = s === 'requested' || s === 'still-looking' || s === 'no-vehicle' ? 0 : s === 'accepted' ? 1 : s === 'arrived' ? 2 : s === 'on-board' ? 3 : 4
  const accepted = s === 'accepted' || s === 'arrived' || s === 'on-board' || s === 'completed'

  return (
    <PhoneLayout title="R3 / R4 · Request status" steps={steps} current={3} notes={<Notes>“Requested. We are finding a driver.” No arrival time is promised without reliable live data. When a driver accepts, the vehicle label and first name appear with a call button. Every status pairs a colour with a word and an icon.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <ActiveNoticeStrip />
        <ResidentHeader back="/resident" title="Your request" />
        <StepIndicator steps={['Requested', 'Accepted', 'On the way', 'On board', 'Completed']} current={stageIndex} />

        <div className="mt-7">
          {s === 'requested' && (
            <Card className="p-5 u-status-card u-status-blue">
              <StatusChip status="requested" />
              <h1 className="u-serif text-[30px] font-semibold mt-3 leading-tight">Requested. We are finding a driver.</h1>
              <p className="text-[16px] text-[var(--muted)] mt-2">We will tell you when a driver accepts. You can call the dispatcher at any time.</p>
            </Card>
          )}
          {s === 'still-looking' && (
            <Card className="p-5 u-status-card u-status-amber">
              <StatusChip status="still-looking" />
              <h1 className="u-serif text-[28px] font-semibold mt-3 leading-tight">Still looking</h1>
              <p className="text-[16px] mt-2">Still looking. You can keep waiting, call the dispatcher, or cancel.</p>
              <div className="mt-4 space-y-2">
                <Button variant="primary" size="lg" className="w-full" onClick={keepWaiting}>Keep waiting</Button>
                <Button variant="secondary" size="lg" className="w-full" onClick={() => setCallOpen(true)}><Phone size={18} /> Call the dispatcher</Button>
              </div>
            </Card>
          )}
          {s === 'no-vehicle' && (
            <Card className="p-5 u-status-card u-status-red">
              <StatusChip status="no-vehicle" />
              <h1 className="u-serif text-[28px] font-semibold mt-3 leading-tight">No vehicle available</h1>
              <p className="text-[16px] mt-2">No vehicle is available for this pickup right now. Please call the dispatcher.</p>
              <Button variant="danger" size="lg" className="w-full mt-4" onClick={() => setCallOpen(true)}><Phone size={18} /> Call the dispatcher</Button>
            </Card>
          )}
          {accepted && (
            <Card className="p-5 u-status-card u-status-green">
              <StatusChip status={s} />
              <h1 className="u-serif text-[28px] font-semibold mt-3 leading-tight">{s === 'completed' ? 'Journey completed. Thank you for using the service.' : 'A driver has accepted your request.'}</h1>
              {s !== 'completed' && <p className="text-[16px] text-[var(--muted)] mt-2">The driver is on the way.</p>}
              <div className="u-panel p-4 mt-4">
                <div className="flex items-center gap-3">
                  <span className="u-vehicle-badge"><Bus size={22} /></span>
                  <div>
                    <div className="font-bold text-[18px]">{resident.vehicleId === 'bus-04' ? 'Bus 04' : resident.vehicleId === 'bus-11' ? 'Bus 11' : resident.vehicleId || 'Bus 04'}</div>
                    <div className="text-[15px] text-[var(--muted)]">Driver: {resident.driverName || 'Musa'}</div>
                  </div>
                </div>
                <Button variant="secondary" size="lg" className="w-full mt-4" onClick={() => setCallOpen(true)}><Phone size={18} /> Call the driver</Button>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Driver arrived', done: s === 'arrived' || s === 'on-board' || s === 'completed' },
                  { label: 'Passengers on board', done: s === 'on-board' || s === 'completed' },
                  { label: 'Journey completed', done: s === 'completed' },
                ].map((x) => (
                  <div key={x.label} className="flex items-center gap-2.5 text-[15px]">
                    {x.done ? <CheckCircle2 size={18} className="text-[var(--green)]" /> : <span className="u-empty-dot" />}
                    <span className={x.done ? 'font-semibold' : 'text-[var(--muted)]'}>{x.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
          {s === 'cancelled' && (
            <Card className="p-5 u-status-card u-status-grey">
              <StatusChip status="cancelled" />
              <h1 className="u-serif text-[28px] font-semibold mt-3 leading-tight">Request cancelled</h1>
              <p className="text-[16px] mt-2">{cancelledAfterAcceptance ? 'Your request has been cancelled. We have told the driver.' : 'Your request has been cancelled. No vehicle was sent.'}</p>
              <Link to="/resident/request" className="u-btn u-btn-primary u-btn-lg w-full mt-4">Make another request</Link>
            </Card>
          )}
        </div>

        <Panel className="p-4 mt-5">
          <Eyebrow>This request</Eyebrow>
          <div className="mt-1">
            <KeyValue k="Pickup" v={resident.pickup} />
            <KeyValue k="Destination" v={resident.destination} />
            <KeyValue k="Vehicle" v={resident.vehicleType} />
            <KeyValue k="Passengers" v={resident.passengers} />
            <KeyValue k="Reference" v={resident.id} />
          </div>
        </Panel>

        {s !== 'cancelled' && s !== 'completed' && (
          <div className="mt-5">
            {!confirmCancel ? (
              <button className="u-text-link text-[15px] font-bold" onClick={() => setConfirmCancel(true)}>Cancel this request</button>
            ) : (
              <Card className="p-4">
                <div className="font-bold text-[16px]">Cancel this request?</div>
                <p className="text-[15px] text-[var(--muted)] mt-1">{accepted ? 'The driver will be told.' : 'No vehicle has been sent yet.'}</p>
                <div className="flex gap-2 mt-4">
                  <Button variant="danger" className="flex-1" onClick={() => { setCancelledAfterAcceptance(accepted); cancelResidentRequest(); setConfirmCancel(false) }}>Yes, cancel</Button>
                  <Button variant="secondary" className="flex-1" onClick={() => setConfirmCancel(false)}>Keep my request</Button>
                </div>
              </Card>
            )}
          </div>
        )}

        <div className="u-panel p-4 mt-6 no-print">
          <div className="u-label mb-2">For the demo</div>
          <div className="flex flex-wrap gap-2">
            <button className="u-mini-chip" onClick={() => acceptRequest(resident.id, 'bus-04', 'Musa')}>A driver accepts</button>
            <button className="u-mini-chip" onClick={advanceTrip}>Advance trip</button>
            <button className="u-mini-chip" onClick={() => setScenario('still-looking')}>Still looking</button>
            <button className="u-mini-chip" onClick={() => setScenario('no-vehicle')}>No vehicle</button>
            <button className="u-mini-chip" onClick={() => setScenario('normal')}>Normal day</button>
          </div>
          <button className="u-text-link text-[14px] font-bold mt-3" onClick={() => navigate('/driver/requests')}>See the driver’s view →</button>
        </div>

        <div className="mt-5"><CallDispatcherBar /></div>
      </div>
    </PhoneLayout>
  )
}

export function ResidentNotices() {
  const { notices, scenario, setScenario } = useDemo()
  return (
    <PhoneLayout title="R5 · Service notices" steps={steps} current={4} notes={<Notes>Notices are written in plain English and paired with an icon and a word. Flooding, closed pickups and extended hours are published by the dispatcher or ISECOM management, never invented by the app.</Notes>}>
      <div className="p-5">
        <ConnectionBanner />
        <ResidentHeader back="/resident" title="Service notices" />
        <h1 className="u-serif text-[30px] font-semibold mt-1">What is happening today</h1>
        <p className="text-[16px] text-[var(--muted)] mt-2 leading-relaxed">Notices from ISECOM and the dispatch office.</p>

        <div className="mt-6 space-y-3">
          {notices.map((n) => (
            <Card key={n.id} className={`p-4 ${n.active ? 'u-notice-active' : ''}`}>
              <div className="flex items-start gap-3">
                <span className="u-notice-icon"><Bell size={19} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[16px]">{n.title}</span>
                    {n.active && <Chip tone="amber" icon={<Info size={13} />}>Active now</Chip>}
                  </div>
                  <p className="text-[15px] mt-1 leading-relaxed">{n.body}</p>
                  <div className="text-[13px] text-[var(--muted)] mt-2">{n.time}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {scenario === 'flood' && <Banner tone="amber" icon={<AlertCircle size={19} />}>Flooding on Church Road. Some pickups are unavailable. Please use Main Gate or call the dispatcher.</Banner>}
        {scenario === 'extended-hours' && <Banner tone="green" icon={<Clock size={19} />}>ISECOM has announced service until 11pm this Friday.</Banner>}

        <div className="u-panel p-4 mt-6 no-print">
          <div className="u-label mb-2">For the demo</div>
          <div className="flex flex-wrap gap-2">
            <button className="u-mini-chip" onClick={() => setScenario('flood')}>Show flood notice</button>
            <button className="u-mini-chip" onClick={() => setScenario('extended-hours')}>Show extended hours</button>
            <button className="u-mini-chip" onClick={() => setScenario('normal')}>Clear notices</button>
          </div>
        </div>

        <Link to="/resident" className="u-btn u-btn-secondary u-btn-lg w-full mt-5">Back to start</Link>
        <div className="mt-3"><CallDispatcherBar /></div>
      </div>
    </PhoneLayout>
  )
}
