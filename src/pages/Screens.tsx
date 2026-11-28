import { Link } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { SCREEN_INVENTORY } from '../lib/data'
import { Card, Chip, Eyebrow } from '../components/ui'

const extra = [
  { name: 'Resident start screen', path: '/resident' },
  { name: 'First-use phone and privacy notice', path: '/resident/verify' },
  { name: 'Publish a service notice (dispatcher)', path: '/dispatch/notices' },
  { name: 'Owner vehicle list', path: '/owner/vehicles' },
  { name: 'Owner control: vehicles, drivers and zones', path: '/owner/control' },
  { name: 'Management reference data', path: '/management/reference' },
  { name: 'Management notices', path: '/management/notices' },
  { name: 'Management reports', path: '/management/reports' },
  { name: 'Design notes overview', path: '/design' },
  { name: 'Assumptions, questions and palette', path: '/design/notes' },
  { name: 'Flow diagrams A to E', path: '/design/flows' },
  { name: 'Style and component sheet', path: '/design/style' },
  { name: 'Microcopy table', path: '/design/microcopy' },
  { name: 'Developer handoff notes', path: '/design/handoff' },
  { name: 'Hero screen exports', path: '/design/exports' },
]

export default function Screens() {
  return (
    <div className="u-wrap py-10 sm:py-12">
      <Eyebrow>Screen inventory · Stage 1</Eyebrow>
      <h1 className="u-serif u-red text-[40px] sm:text-[50px] font-semibold mt-2">Every page, ready to open</h1>
      <p className="text-[17px] text-[var(--muted)] mt-3 max-w-[760px]">All 17 screens from the brief, plus the extra states and the written deliverables. Each link opens a working screen. Use the “Demo state” menu at the top to see edge cases.</p>

      <Card className="mt-8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="u-table">
            <thead>
              <tr><th>ID</th><th>Screen</th><th>User</th><th>Device</th><th>Priority</th><th>Open</th></tr>
            </thead>
            <tbody>
              {SCREEN_INVENTORY.map((s) => (
                <tr key={s.id}>
                  <td className="font-bold text-[var(--blue-dark)]">{s.id}</td>
                  <td className="font-semibold">{s.name}</td>
                  <td>{s.user}</td>
                  <td>{s.device}</td>
                  <td><Chip tone={s.priority === 'Must' ? 'blue' : s.priority === 'Should' ? 'amber' : 'grey'}>{s.priority}</Chip></td>
                  <td><Link to={s.path} className="u-text-link inline-flex items-center gap-1 font-bold">Open <ArrowUpRight size={15} /></Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 mt-8">
        <Card className="p-7">
          <Eyebrow>Also built</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-4">Extra screens and deliverables</h2>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {extra.map((e) => (
              <li key={e.path} className="flex items-center gap-2 py-1.5 border-b border-[var(--line)]">
                <CheckCircle2 size={16} className="text-[var(--green)] shrink-0" />
                <Link to={e.path} className="u-text-link text-[15px]">{e.name}</Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-7 bg-[var(--panel)]">
          <Eyebrow>How to use this index</Eyebrow>
          <h2 className="u-serif text-[28px] font-semibold mt-2 mb-4">For the meeting</h2>
          <p className="text-[16px] leading-relaxed">Start at the demo launcher. The two hero experiences are the resident’s request-and-status flow and the fleet owner’s dashboard.</p>
          <p className="text-[16px] leading-relaxed mt-3">On a phone, the resident and driver screens fill the screen. On a laptop they sit in a 390 px phone view with short notes beside them.</p>
          <Link to="/" className="u-btn u-btn-primary mt-6">Back to the demo launcher</Link>
        </Card>
      </div>
    </div>
  )
}
