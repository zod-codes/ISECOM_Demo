import { HOURS } from '../lib/data'

export function BarChart({ data, unit = '', tone = 'blue', height = 120 }: {
  data: { label: string; value: number }[]; unit?: string; tone?: 'blue' | 'red' | 'green'; height?: number
}) {
  const max = Math.max(1, ...data.map((d) => d.value))
  const color = tone === 'red' ? 'var(--red)' : tone === 'green' ? 'var(--green)' : 'var(--blue)'
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="flex-1 flex flex-col items-center justify-end h-full group" title={`${d.label}: ${d.value}${unit}`}>
            <span className="text-[11px] font-bold mb-1" style={{ color }}>{d.value}</span>
            <div className="w-full rounded-t-[5px] transition-all" style={{ height: `${Math.max(4, (d.value / max) * (height - 34))}px`, background: color, opacity: d.value === max ? 1 : 0.72 }} />
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 mt-2">
        {data.map((d) => <div key={d.label} className="flex-1 text-center text-[11px] text-[var(--muted)]">{d.label}</div>)}
      </div>
    </div>
  )
}

export function HourBars({ values, tone = 'blue' }: { values: number[]; tone?: 'blue' | 'red' | 'green' }) {
  return <BarChart data={HOURS.map((h, i) => ({ label: h, value: values[i] ?? 0 }))} tone={tone} unit=" trips" />
}

export function HeatGrid({ rows, title }: { rows: { name: string; values: number[] }[]; title?: string }) {
  const max = Math.max(...rows.flatMap((r) => r.values))
  return (
    <div className="overflow-x-auto">
      {title && <div className="text-[14px] font-semibold mb-3">{title}</div>}
      <div className="min-w-[620px]">
        <div className="grid gap-1 mb-1" style={{ gridTemplateColumns: '150px repeat(12, 1fr)' }}>
          <div />
          {HOURS.map((h) => <div key={h} className="text-[11px] text-center text-[var(--muted)] font-semibold">{h}</div>)}
        </div>
        {rows.map((r) => (
          <div key={r.name} className="grid gap-1 mb-1 items-center" style={{ gridTemplateColumns: '150px repeat(12, 1fr)' }}>
            <div className="text-[13px] font-semibold truncate pr-2">{r.name}</div>
            {r.values.map((v, i) => {
              const intensity = v / max
              const bg = intensity > 0.75 ? '#1D5B96' : intensity > 0.5 ? '#7FA6C9' : intensity > 0.25 ? '#C4D8E9' : '#E9EEF2'
              const color = intensity > 0.5 ? '#FFFFFF' : '#17283B'
              return <div key={i} className="h-9 rounded-[5px] flex items-center justify-center text-[12px] font-bold" style={{ background: bg, color }} title={`${r.name} at ${HOURS[i]}: ${v} requests`}>{v}</div>
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 text-[13px] text-[var(--muted)]">
        <span>Quiet</span>
        <span className="h-3 w-8 rounded-sm bg-[#E9EEF2]" />
        <span className="h-3 w-8 rounded-sm bg-[#C4D8E9]" />
        <span className="h-3 w-8 rounded-sm bg-[#7FA6C9]" />
        <span className="h-3 w-8 rounded-sm bg-[#1D5B96]" />
        <span>Busy</span>
        <span className="ml-2">Numbers are request counts, not colours alone.</span>
      </div>
    </div>
  )
}

export function Sparkline({ values, width = 180, height = 48 }: { values: number[]; width?: number; height?: number }) {
  const max = Math.max(1, ...values)
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * (width - 4) + 2},${height - 4 - (v / max) * (height - 10)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label="Activity over recent weeks">
      <polyline points={pts} fill="none" stroke="#1D5B96" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={width - 2} cy={height - 4 - (values[values.length - 1] / max) * (height - 10)} r="3.5" fill="#12406E" />
    </svg>
  )
}

export function FullnessRing({ value, label }: { value: number; label?: string }) {
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div className="flex items-center gap-4">
      <svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label={`${value} percent of seats filled`}>
        <circle cx="44" cy="44" r={r} fill="none" stroke="#E9EEF2" strokeWidth="10" />
        <circle cx="44" cy="44" r={r} fill="none" stroke="#1D5B96" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} transform="rotate(-90 44 44)" />
        <text x="44" y="49" textAnchor="middle" fontSize="18" fontWeight="700" fill="#17283B" fontFamily="DM Sans, sans-serif">{value}%</text>
      </svg>
      <div className="text-[15px] text-[var(--muted)] max-w-[180px]">{label || 'of seats filled across today’s trips'}</div>
    </div>
  )
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="flex justify-between text-[14px] font-semibold mb-1.5"><span>{label}</span><span>{value}%</span></div>
      <div className="h-2.5 rounded-full bg-[var(--panel)] overflow-hidden">
        <div className="h-full rounded-full bg-[var(--blue)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}
