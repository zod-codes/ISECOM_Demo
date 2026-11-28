import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  INITIAL_QUEUE, NOTICES, VEHICLES, type Notice, type RideRequest, type Role,
  type Scenario, type TripStage, type Vehicle, type Zone,
} from './data'

export interface Draft {
  vehicleType: 'Bus' | 'Keke'
  pickup: string
  destination: string
  passengers: number
  share: boolean
}

interface DriverState {
  signedIn: boolean
  online: boolean
  vehicleId: string
  tripStage: TripStage
  sharedAdded: boolean
  requestTaken: boolean
  alertOn: boolean
}

interface DemoState {
  role: Role | null
  scenario: Scenario
  firstUseDone: boolean
  draft: Draft
  resident: RideRequest | null
  queue: RideRequest[]
  vehicles: Vehicle[]
  driver: DriverState
  notices: Notice[]
  approvals: Record<string, boolean>
  zoneRules: Record<string, Zone[]>
  approvedDrivers: Record<string, string[]>
  callOpen: boolean
  toast: string | null
  lastUpdated: number
  baselineEmpty: boolean
}

const initialDraft: Draft = {
  vehicleType: 'Bus', pickup: 'Main Gate', destination: 'Market Junction', passengers: 1, share: true,
}

function makeInitial(): DemoState {
  return {
    role: null,
    scenario: 'normal',
    firstUseDone: false,
    draft: { ...initialDraft },
    resident: null,
    queue: INITIAL_QUEUE.map((r) => ({ ...r })),
    vehicles: VEHICLES.map((v) => ({ ...v, zones: [...v.zones], approvedDrivers: [...v.approvedDrivers], activity: [...v.activity] })),
    driver: { signedIn: false, online: false, vehicleId: 'bus-04', tripStage: 'none', sharedAdded: false, requestTaken: false, alertOn: true },
    notices: NOTICES.map((n) => ({ ...n })),
    approvals: { 'main-gate': true, 'market-junction': true, 'estate-a-gate': true, 'estate-b-gate': true, 'clinic-junction': false, 'church-road': true },
    zoneRules: Object.fromEntries(VEHICLES.map((v) => [v.id, [...v.zones]])),
    approvedDrivers: Object.fromEntries(VEHICLES.map((v) => [v.id, [...v.approvedDrivers]])),
    callOpen: false,
    toast: null,
    lastUpdated: Date.now(),
    baselineEmpty: false,
  }
}

interface DemoContextValue extends DemoState {
  setRole: (r: Role | null) => void
  setScenario: (s: Scenario) => void
  setDraft: (d: Partial<Draft>) => void
  setFirstUseDone: (v: boolean) => void
  submitRequest: () => void
  seedResident: () => void
  acceptRequest: (id: string, vehicleId: string, driverName: string) => void
  assignVehicle: (id: string, vehicleId: string) => void
  updateRequest: (id: string, patch: Partial<RideRequest>) => void
  advanceTrip: () => void
  cancelResidentRequest: () => void
  keepWaiting: () => void
  signInDriver: () => void
  toggleOnline: () => void
  selectDriverVehicle: (id: string) => void
  setDriverStage: (s: TripStage) => void
  addSharedPassengers: () => void
  markRequestTaken: () => void
  toggleAlert: () => void
  createCallerRequest: (d: { pickup: string; destination: string; vehicleType: 'Bus' | 'Keke'; passengers: number; source: 'caller' | 'walk-up' }) => void
  publishNotice: (n: { kind: Notice['kind']; title: string; body: string }) => void
  toggleNotice: (id: string) => void
  toggleApproval: (id: string) => void
  toggleZone: (vehicleId: string, zone: Zone) => void
  toggleDriverApproval: (vehicleId: string, name: string) => void
  setCallOpen: (v: boolean) => void
  showToast: (msg: string) => void
  setBaselineEmpty: (v: boolean) => void
  restart: () => void
}

const DemoContext = createContext<DemoContextValue | null>(null)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(makeInitial)

  const patch = useCallback((p: Partial<DemoState> | ((s: DemoState) => Partial<DemoState>)) => {
    setState((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p), lastUpdated: Date.now() }))
  }, [])

  const showToast = useCallback((msg: string) => {
    setState((s) => ({ ...s, toast: msg, lastUpdated: Date.now() }))
    window.setTimeout(() => setState((s) => (s.toast === msg ? { ...s, toast: null } : s)), 4200)
  }, [])

  const value = useMemo<DemoContextValue>(() => ({
    ...state,
    setRole: (role) => patch({ role }),
    setScenario: (scenario) => patch((s) => {
      let resident = s.resident
      if (resident && scenario === 'still-looking') resident = { ...resident, status: 'still-looking' }
      if (resident && scenario === 'no-vehicle') resident = { ...resident, status: 'no-vehicle' }
      if (resident && scenario === 'normal' && (resident.status === 'still-looking' || resident.status === 'no-vehicle')) resident = { ...resident, status: 'requested' }
      const notices = s.notices.map((n) => ({ ...n, active: scenario === 'flood' ? n.kind === 'flood' : scenario === 'extended-hours' ? n.kind === 'hours' : false }))
      return { scenario, resident, notices }
    }),
    setDraft: (d) => patch((s) => ({ draft: { ...s.draft, ...d } })),
    setFirstUseDone: (firstUseDone) => patch({ firstUseDone }),
    seedResident: () => patch((s) => {
      if (s.resident) return {}
      const request: RideRequest = {
        id: 'R-1046', pickup: 'Market Junction', destination: 'Main Gate',
        vehicleType: 'Bus', passengers: 2, share: true,
        waitMinutes: 1, status: 'requested', source: 'app',
      }
      return { resident: request, queue: [...s.queue, request] }
    }),
    submitRequest: () => patch((s) => {
      const request: RideRequest = {
        id: 'R-1046', pickup: s.draft.pickup, destination: s.draft.destination,
        vehicleType: s.draft.vehicleType, passengers: s.draft.passengers, share: s.draft.share,
        waitMinutes: 0, status: 'requested', source: 'app',
      }
      return { resident: request, queue: [...s.queue, request], firstUseDone: true }
    }),
    acceptRequest: (id, vehicleId, driverName) => patch((s) => ({
      queue: s.queue.map((r) => r.id === id ? { ...r, status: 'accepted', vehicleId, driverName } : r),
      resident: s.resident && s.resident.id === id ? { ...s.resident, status: 'accepted', vehicleId, driverName } : s.resident,
      vehicles: s.vehicles.map((v) => v.id === vehicleId ? { ...v, status: 'on-trip' as const } : v),
      driver: { ...s.driver, tripStage: 'accepted', requestTaken: false },
    })),
    assignVehicle: (id, vehicleId) => patch((s) => {
      const v = s.vehicles.find((x) => x.id === vehicleId)
      return {
        queue: s.queue.map((r) => r.id === id ? { ...r, status: 'accepted', vehicleId, driverName: v?.driver } : r),
        resident: s.resident && s.resident.id === id ? { ...s.resident, status: 'accepted', vehicleId, driverName: v?.driver } : s.resident,
        vehicles: s.vehicles.map((x) => x.id === vehicleId ? { ...x, status: 'on-trip' as const } : x),
      }
    }),
    updateRequest: (id, p) => patch((s) => ({
      queue: s.queue.map((r) => r.id === id ? { ...r, ...p } : r),
      resident: s.resident && s.resident.id === id ? { ...s.resident, ...p } : s.resident,
    })),
    advanceTrip: () => patch((s) => {
      const order: TripStage[] = ['none', 'accepted', 'arrived', 'on-board', 'completed']
      const next = order[Math.min(order.indexOf(s.driver.tripStage) + 1, order.length - 1)]
      const statusMap: Record<TripStage, RideRequest['status']> = {
        none: 'requested', accepted: 'accepted', arrived: 'arrived', 'on-board': 'on-board', completed: 'completed',
      }
      return {
        driver: { ...s.driver, tripStage: next },
        resident: s.resident ? { ...s.resident, status: statusMap[next] } : s.resident,
        queue: s.queue.map((r) => r.id === s.resident?.id ? { ...r, status: statusMap[next] } : r),
      }
    }),
    cancelResidentRequest: () => patch((s) => ({
      resident: s.resident ? { ...s.resident, status: 'cancelled' } : s.resident,
      queue: s.queue.filter((r) => r.id !== s.resident?.id),
      driver: { ...s.driver, tripStage: 'none' },
    })),
    keepWaiting: () => patch((s) => ({
      resident: s.resident ? { ...s.resident, status: 'still-looking' } : s.resident,
      queue: s.queue.map((r) => r.id === s.resident?.id ? { ...r, status: 'still-looking' } : r),
    })),
    signInDriver: () => patch((s) => ({ driver: { ...s.driver, signedIn: true } })),
    toggleOnline: () => patch((s) => ({ driver: { ...s.driver, online: !s.driver.online } })),
    selectDriverVehicle: (vehicleId) => patch((s) => ({ driver: { ...s.driver, vehicleId } })),
    setDriverStage: (tripStage) => patch((s) => ({ driver: { ...s.driver, tripStage } })),
    addSharedPassengers: () => patch((s) => ({ driver: { ...s.driver, sharedAdded: true } })),
    markRequestTaken: () => patch((s) => ({ driver: { ...s.driver, requestTaken: !s.driver.requestTaken } })),
    toggleAlert: () => patch((s) => ({ driver: { ...s.driver, alertOn: !s.driver.alertOn } })),
    createCallerRequest: (d) => patch((s) => ({
      queue: [...s.queue, {
        id: `R-${1050 + s.queue.length}`, pickup: d.pickup, destination: d.destination,
        vehicleType: d.vehicleType, passengers: d.passengers, share: true,
        waitMinutes: 0, status: 'requested', source: d.source,
        note: d.source === 'caller' ? 'Entered for a caller' : 'Entered for a walk-up resident',
      }],
    })),
    publishNotice: (n) => patch((s) => ({
      notices: [{ id: `N-${s.notices.length + 1}`, ...n, time: 'Just now', active: true }, ...s.notices],
    })),
    toggleNotice: (id) => patch((s) => ({ notices: s.notices.map((n) => n.id === id ? { ...n, active: !n.active } : n) })),
    toggleApproval: (id) => patch((s) => ({ approvals: { ...s.approvals, [id]: !s.approvals[id] } })),
    toggleZone: (vehicleId, zone) => patch((s) => {
      const current = s.zoneRules[vehicleId] || []
      const next = current.includes(zone) ? current.filter((z) => z !== zone) : [...current, zone]
      return { zoneRules: { ...s.zoneRules, [vehicleId]: next } }
    }),
    toggleDriverApproval: (vehicleId, name) => patch((s) => {
      const current = s.approvedDrivers[vehicleId] || []
      const next = current.includes(name) ? current.filter((n) => n !== name) : [...current, name]
      return { approvedDrivers: { ...s.approvedDrivers, [vehicleId]: next } }
    }),
    setCallOpen: (callOpen) => patch({ callOpen }),
    showToast,
    setBaselineEmpty: (baselineEmpty) => patch({ baselineEmpty }),
    restart: () => setState(makeInitial()),
  }), [state, patch, showToast])

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext)
  if (!ctx) throw new Error('useDemo must be used inside DemoProvider')
  return ctx
}
