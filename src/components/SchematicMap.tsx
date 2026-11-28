import { PICKUP_POINTS } from '../lib/data'

const coords: Record<string, { x: number; y: number; labelX: number; labelY: number; anchor: 'start' | 'middle' | 'end' }> = {
  'main-gate': { x: 90, y: 190, labelX: 90, labelY: 222, anchor: 'middle' },
  'market-junction': { x: 235, y: 90, labelX: 235, labelY: 62, anchor: 'middle' },
  'estate-a-gate': { x: 390, y: 165, labelX: 390, labelY: 198, anchor: 'middle' },
  'estate-b-gate': { x: 540, y: 90, labelX: 540, labelY: 62, anchor: 'middle' },
  'clinic-junction': { x: 300, y: 225, labelX: 300, labelY: 252, anchor: 'middle' },
  'church-road': { x: 470, y: 225, labelX: 470, labelY: 252, anchor: 'middle' },
}

export default function SchematicMap({
  selected, onSelect, compact = false, unserved = false,
}: {
  selected?: string; onSelect?: (id: string) => void; compact?: boolean; unserved?: boolean
}) {
  const heat: Record<string, number> = { 'market-junction': 14, 'main-gate': 6, 'estate-a-gate': 3, 'clinic-junction': 2, 'church-road': 1, 'estate-b-gate': 1 }
  return (
    <div className="u-map">
      <svg viewBox="0 0 640 285" role="img" aria-label="Simple schematic of the six approved pickup points" className="w-full h-auto">
        <rect x="0" y="0" width="640" height="285" fill="#F4F7F9" />
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 52} y1="0" x2={i * 52} y2="285" stroke="#E1E8ED" strokeWidth="1" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 52} x2="640" y2={i * 52} stroke="#E1E8ED" strokeWidth="1" />
        ))}
        <path d="M90 190 L235 90 L390 165 L540 90" fill="none" stroke="#1D5B96" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        <path d="M235 90 L300 225 L470 225 L390 165" fill="none" stroke="#1D5B96" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 8" opacity="0.55" />
        <path d="M540 90 L470 225" fill="none" stroke="#1D5B96" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
        {PICKUP_POINTS.map((p) => {
          const c = coords[p.id]
          const isSelected = selected === p.id || selected === p.name
          const count = unserved ? heat[p.id] : 0
          return (
            <g key={p.id} onClick={() => onSelect?.(p.id)} style={{ cursor: onSelect ? 'pointer' : 'default' }} role={onSelect ? 'button' : undefined} aria-label={p.name}>
              {isSelected && <circle cx={c.x} cy={c.y} r="24" fill="#1D5B96" opacity="0.16" />}
              {unserved && count >= 6 && <circle cx={c.x} cy={c.y} r="22" fill="#8A2F2B" opacity="0.12" />}
              <circle cx={c.x} cy={c.y} r={isSelected ? 11 : 8} fill={isSelected ? '#12406E' : '#FFFFFF'} stroke="#1D5B96" strokeWidth="3" />
              {isSelected && <circle cx={c.x} cy={c.y} r="3.5" fill="#FFFFFF" />}
              <text x={c.labelX} y={c.labelY} textAnchor={c.anchor} fontSize={compact ? 15 : 16} fontWeight={isSelected ? 700 : 600} fill="#17283B" fontFamily="DM Sans, sans-serif">{p.name}</text>
              {unserved && <text x={c.x} y={c.y - 20} textAnchor="middle" fontSize="13" fontWeight="700" fill="#8A2F2B" fontFamily="DM Sans, sans-serif">{count} unserved</text>}
            </g>
          )
        })}
      </svg>
      <div className="u-map-caption">
        <span className="inline-flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[var(--blue)] inline-block" /> Approved pickup point</span>
        <span>Schematic only · no street detail</span>
      </div>
    </div>
  )
}
