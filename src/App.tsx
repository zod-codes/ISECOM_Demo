import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { DemoProvider } from './lib/demo'
import { Shell } from './components/Shell'
import Launcher from './pages/Launcher'
import Screens from './pages/Screens'
import NotFound from './pages/NotFound'
import {
  ResidentStart, ResidentRequest, ResidentReview, ResidentVerify, ResidentStatus, ResidentNotices,
} from './pages/resident'
import { DriverStart, DriverRequests, DriverTrip, DriverDay } from './pages/driver'
import { DispatchQueue, DispatchCreate, DispatchNotices } from './pages/dispatch'
import {
  OwnerToday, OwnerVehicles, OwnerVehicleDetail, OwnerInsights, OwnerReport, OwnerControl,
} from './pages/owner'
import {
  ManagementSummary, ManagementReference, ManagementNotices, ManagementReports,
} from './pages/management'
import {
  DesignOverview, DesignNotes, DesignFlows, DesignStyle, DesignMicrocopy, DesignHandoff, DesignExports,
} from './pages/design'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <DemoProvider>
      <ScrollToTop />
      <Shell>
        <Routes>
          <Route path="/" element={<Launcher />} />
          <Route path="/screens" element={<Screens />} />

          <Route path="/resident" element={<ResidentStart />} />
          <Route path="/resident/request" element={<ResidentRequest />} />
          <Route path="/resident/review" element={<ResidentReview />} />
          <Route path="/resident/verify" element={<ResidentVerify />} />
          <Route path="/resident/status" element={<ResidentStatus />} />
          <Route path="/resident/status/accepted" element={<ResidentStatus initialAccepted />} />
          <Route path="/resident/notices" element={<ResidentNotices />} />

          <Route path="/driver" element={<DriverStart />} />
          <Route path="/driver/requests" element={<DriverRequests />} />
          <Route path="/driver/trip" element={<DriverTrip />} />
          <Route path="/driver/day" element={<DriverDay />} />

          <Route path="/dispatch" element={<DispatchQueue />} />
          <Route path="/dispatch/create" element={<DispatchCreate />} />
          <Route path="/dispatch/notices" element={<DispatchNotices />} />

          <Route path="/owner" element={<OwnerToday />} />
          <Route path="/owner/vehicles" element={<OwnerVehicles />} />
          <Route path="/owner/vehicles/:id" element={<OwnerVehicleDetail />} />
          <Route path="/owner/insights" element={<OwnerInsights />} />
          <Route path="/owner/report" element={<OwnerReport />} />
          <Route path="/owner/control" element={<OwnerControl />} />

          <Route path="/management" element={<ManagementSummary />} />
          <Route path="/management/reference" element={<ManagementReference />} />
          <Route path="/management/notices" element={<ManagementNotices />} />
          <Route path="/management/reports" element={<ManagementReports />} />

          <Route path="/design" element={<DesignOverview />} />
          <Route path="/design/notes" element={<DesignNotes />} />
          <Route path="/design/flows" element={<DesignFlows />} />
          <Route path="/design/style" element={<DesignStyle />} />
          <Route path="/design/microcopy" element={<DesignMicrocopy />} />
          <Route path="/design/handoff" element={<DesignHandoff />} />
          <Route path="/design/exports" element={<DesignExports />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Shell>
    </DemoProvider>
  )
}
