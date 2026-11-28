import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Card } from '../components/ui'

export default function NotFound() {
  return (
    <div className="u-wrap py-20 max-w-[620px]">
      <Card className="p-9 text-center">
        <div className="u-serif u-red text-[64px] leading-none font-semibold">404</div>
        <h1 className="text-[24px] font-semibold mt-3">This screen is not in the concept</h1>
        <p className="text-[16px] text-[var(--muted)] mt-2">The link may be from outside the prototype. Every screen in the brief is listed in the screen inventory.</p>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <Link to="/" className="u-btn u-btn-primary"><ArrowLeft size={18} /> Demo launcher</Link>
          <Link to="/screens" className="u-btn u-btn-secondary">All screens</Link>
        </div>
      </Card>
    </div>
  )
}
