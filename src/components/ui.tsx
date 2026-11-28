import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle, AlertTriangle, Bell, Bus, Check, CheckCircle2, CircleCheck, Clock,
  Hourglass, MapPin, MinusCircle, Navigation, PauseCircle, Phone, ShieldCheck,
  WifiOff, X, XCircle,
} from 'lucide-react'
import { useDemo } from '../lib/demo'
import type { RequestStatus } from '../lib/data'

type Variant = 'primary' | 'secondary' | 'quiet' | 'danger' | 'dark'
type Size = 'md' | 'lg'

export function btnClass(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `u-btn u-btn-${variant} ${size === 'lg' ? 'u-btn-lg' : ''} ${extra}`
}

export function Button({ variant = 'primary', size = 'md', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button className={btnClass(variant, size, className)} {...props} />
}

export function LinkButton({ to, variant = 'primary', size = 'md', className = '', children }: {
  to: string; variant?: Variant; size?: Size; className?: string; children: ReactNode
}) {
  return <Link to={to} className={btnClass(variant, size, className)}>{children}</Link>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`u-card ${className}`}>{children}</div>
}

export function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`u-panel ${className}`}>{children}</div>
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`u-label ${className}`}>{children}</div>
}

export function Heading({ children, kicker, className = '', serif = true }: {
  children: ReactNode; kicker?: string; className?: string; serif?: boolean
}) {
  return (
    <div className={className}>
      {kicker && <Eyebrow className="mb-2">{kicker}</Eyebrow>}
      <h1 className={`${serif ? 'u-serif' : ''} u-red text-[32px] leading-[1.15] sm:text-[40px] font-semibold tracking-[-0.01em]`}>{children}</h1>
    </div>
  )
}

export function SubHeading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[20px] font-semibold tracking-[-0.01em] ${className}`}>{children}</h2>
}

type ChipTone = 'blue' | 'green' | 'amber' | 'red' | 'grey'
const chipTone: Record<ChipTone, string> = {
  blue: 'u-chip-blue', green: 'u-chip-green', amber: 'u-chip-amber', red: 'u-chip-red', grey: 'u-chip-grey',
}

export function Chip({ children, tone = 'grey', icon, className = '' }: {
  children: ReactNode; tone?: ChipTone; icon?: ReactNode; className?: string
}) {
  return <span className={`u-chip ${chipTone[tone]} ${className}`}>{icon}{children}</span>
}

const statusMap: Record<string, { label: string; tone: ChipTone; icon: ReactNode }> = {
  requested: { label: 'Requested', tone: 'blue', icon: <Clock size={15} /> },
  'still-looking': { label: 'Still looking', tone: 'amber', icon: <Hourglass size={15} /> },
  'no-vehicle': { label: 'No vehicle available', tone: 'red', icon: <AlertCircle size={15} /> },
  accepted: { label: 'Accepted', tone: 'green', icon: <CheckCircle2 size={15} /> },
  arrived: { label: 'Driver arrived', tone: 'green', icon: <MapPin size={15} /> },
  'on-board': { label: 'On board', tone: 'green', icon: <Bus size={15} /> },
  completed: { label: 'Completed', tone: 'grey', icon: <Check size={15} /> },
  cancelled: { label: 'Cancelled', tone: 'grey', icon: <XCircle size={15} /> },
  expired: { label: 'No response', tone: 'grey', icon: <X size={15} /> },
  free: { label: 'Online and free', tone: 'green', icon: <CircleCheck size={15} /> },
  'on-trip': { label: 'On a trip', tone: 'blue', icon: <Navigation size={15} /> },
  offline: { label: 'Offline', tone: 'grey', icon: <MinusCircle size={15} /> },
  idle: { label: 'Idle today', tone: 'amber', icon: <PauseCircle size={15} /> },
  'long-wait': { label: 'Long wait', tone: 'red', icon: <AlertTriangle size={15} /> },
  'no-connection': { label: 'No connection', tone: 'red', icon: <WifiOff size={15} /> },
  notice: { label: 'Service notice', tone: 'amber', icon: <Bell size={15} /> },
  private: { label: 'Only you can see this', tone: 'blue', icon: <ShieldCheck size={15} /> },
}

export function StatusChip({ status }: { status: RequestStatus | string }) {
  const s = statusMap[status] || { label: status, tone: 'grey' as ChipTone, icon: <Clock size={15} /> }
  return <Chip tone={s.tone} icon={s.icon}>{s.label}</Chip>
}

export function Field({ label, hint, children, htmlFor }: {
  label: string; hint?: string; children: ReactNode; htmlFor?: string
}) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="block text-[15px] font-semibold mb-2">{label}</span>
      {children}
      {hint && <span className="block text-[14px] text-[var(--muted)] mt-2">{hint}</span>}
    </label>
  )
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="u-input w-full" {...props} />
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="u-input w-full" {...props} />
}

export function Toggle({ checked, onChange, label, description, disabled = false }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; description?: string; disabled?: boolean
}) {
  return (
    <label className={`flex items-start gap-3 ${disabled ? 'opacity-60' : 'cursor-pointer'}`}>
      <input
        type="checkbox" className="u-check mt-1" checked={checked} disabled={disabled}
        onChange={(e) => onChange(e.target.checked)} aria-label={label}
      />
      <span>
        <span className="block font-semibold text-[16px]">{label}</span>
        {description && <span className="block text-[15px] text-[var(--muted)] mt-0.5">{description}</span>}
      </span>
    </label>
  )
}

export function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-0 w-full" aria-label="Progress">
      {steps.map((step, i) => (
        <li key={step} className="flex-1 min-w-0">
          <div className="flex items-center">
            <span className={`u-step-dot ${i < current ? 'is-done' : i === current ? 'is-current' : ''}`}>
              {i < current ? <Check size={14} /> : i + 1}
            </span>
            {i < steps.length - 1 && <span className={`u-step-line ${i < current ? 'is-done' : ''}`} />}
          </div>
          <span className={`block text-[12px] mt-1.5 leading-tight ${i === current ? 'font-bold text-[var(--blue-dark)]' : 'text-[var(--muted)]'}`}>{step}</span>
        </li>
      ))}
    </ol>
  )
}

export function Banner({ tone = 'blue', title, children, icon }: {
  tone?: ChipTone; title?: string; children: ReactNode; icon?: ReactNode
}) {
  return (
    <div className={`u-banner u-banner-${tone}`} role="status">
      <div className="flex gap-3 items-start">
        <span className="shrink-0 mt-0.5">{icon || <Bell size={20} />}</span>
        <div className="min-w-0">
          {title && <div className="font-bold text-[16px] mb-0.5">{title}</div>}
          <div className="text-[15px] leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <Card className="p-8 text-center">
      <div className="mx-auto w-14 h-14 rounded-full bg-[var(--panel)] flex items-center justify-center mb-4 text-[var(--blue)]">
        <ShieldCheck size={26} />
      </div>
      <SubHeading>{title}</SubHeading>
      <p className="text-[16px] text-[var(--muted)] mt-2 max-w-[420px] mx-auto">{body}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </Card>
  )
}

export function StatCard({ label, value, compare, tone = 'blue' }: {
  label: string; value: string; compare?: string; tone?: ChipTone
}) {
  return (
    <Card className="p-5">
      <div className="text-[14px] font-semibold text-[var(--muted)]">{label}</div>
      <div className="u-serif text-[38px] leading-none mt-2 font-semibold">{value}</div>
      {compare && <div className={`mt-3 text-[14px] font-semibold u-text-${tone}`}>{compare}</div>}
    </Card>
  )
}

export function CallDispatcherBar({ label = 'Call the dispatcher' }: { label?: string }) {
  const { setCallOpen } = useDemo()
  return (
    <button className="u-callbar" onClick={() => setCallOpen(true)}>
      <Phone size={20} /> <span>{label}</span>
    </button>
  )
}

export function CallModal() {
  const { callOpen, setCallOpen } = useDemo()
  if (!callOpen) return null
  return (
    <div className="u-modal-backdrop" onClick={() => setCallOpen(false)} role="presentation">
      <div className="u-modal" role="dialog" aria-modal="true" aria-label="Call the dispatcher" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start gap-4">
          <div>
            <Eyebrow>Human help</Eyebrow>
            <SubHeading className="mt-1">Call the dispatcher</SubHeading>
          </div>
          <button className="u-icon-btn" onClick={() => setCallOpen(false)} aria-label="Close"><X size={20} /></button>
        </div>
        <p className="text-[16px] text-[var(--muted)] mt-3">A person can enter a request for you, or tell you what is happening on the road. This number is fictional for the concept.</p>
        <div className="u-panel p-4 mt-4 text-[18px] font-bold">+234 800 000 0000</div>
        <a href="tel:+2348000000000" className={btnClass('primary', 'lg', 'w-full mt-4')}><Phone size={19} /> Start a call</a>
        <Button variant="secondary" size="lg" className="w-full mt-3" onClick={() => setCallOpen(false)}>Close</Button>
      </div>
    </div>
  )
}

export function Toast() {
  const { toast } = useDemo()
  if (!toast) return null
  return <div className="u-toast" role="status"><CheckCircle2 size={19} /> {toast}</div>
}

export function RuleLine({ children }: { children: ReactNode }) {
  return <div className="flex gap-2.5 items-start text-[15px] leading-relaxed"><Check size={17} className="shrink-0 mt-1 text-[var(--green)]" /><span>{children}</span></div>
}

export function KeyValue({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-[var(--line)] last:border-0">
      <span className="text-[15px] text-[var(--muted)]">{k}</span>
      <span className="text-[15px] font-semibold text-right">{v}</span>
    </div>
  )
}
