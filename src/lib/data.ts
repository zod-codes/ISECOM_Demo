export type Role = 'resident' | 'driver' | 'dispatcher' | 'owner' | 'management'

export type Zone = 'Community' | 'Estate A' | 'Estate B'

export type VehicleType = 'Bus' | 'Keke' | 'Okada'

export type RequestStatus =
  | 'requested'
  | 'still-looking'
  | 'no-vehicle'
  | 'accepted'
  | 'arrived'
  | 'on-board'
  | 'completed'
  | 'cancelled'
  | 'expired'

export type TripStage = 'none' | 'accepted' | 'arrived' | 'on-board' | 'completed'

export type Scenario =
  | 'normal'
  | 'still-looking'
  | 'no-vehicle'
  | 'outside-hours'
  | 'weak-connection'
  | 'flood'
  | 'extended-hours'

export interface PickupPoint {
  id: string
  name: string
  zone: Zone
  nearest?: boolean
}

export interface Destination {
  id: string
  name: string
  zone: Zone
}

export interface Vehicle {
  id: string
  label: string
  type: VehicleType
  seats: number
  zones: Zone[]
  driver: string
  approvedDrivers: string[]
  status: 'free' | 'on-trip' | 'offline' | 'idle'
  tripsToday: number
  fullness: number
  serviceDue?: string
  note?: string
  recordsOnly?: boolean
  busyHours: number[]
  activity: { time: string; driver: string; event: string }[]
}

export interface RideRequest {
  id: string
  pickup: string
  destination: string
  vehicleType: Exclude<VehicleType, 'Okada'>
  passengers: number
  share: boolean
  waitMinutes: number
  status: RequestStatus
  source: 'app' | 'caller' | 'walk-up'
  vehicleId?: string
  driverName?: string
  note?: string
}

export interface Notice {
  id: string
  kind: 'flood' | 'hours' | 'pickup'
  title: string
  body: string
  time: string
  active: boolean
}

export interface ScreenItem {
  id: string
  name: string
  user: string
  device: string
  priority: 'Must' | 'Should' | 'Could'
  path: string
}

export const PICKUP_POINTS: PickupPoint[] = [
  { id: 'main-gate', name: 'Main Gate', zone: 'Community', nearest: true },
  { id: 'market-junction', name: 'Market Junction', zone: 'Community' },
  { id: 'estate-a-gate', name: 'Estate A Gate', zone: 'Estate A' },
  { id: 'estate-b-gate', name: 'Estate B Gate', zone: 'Estate B' },
  { id: 'clinic-junction', name: 'Clinic Junction', zone: 'Community' },
  { id: 'church-road', name: 'Church Road', zone: 'Community' },
]

export const DESTINATIONS: Destination[] = [
  { id: 'main-gate', name: 'Main Gate', zone: 'Community' },
  { id: 'market-junction', name: 'Market Junction', zone: 'Community' },
  { id: 'estate-a-gate', name: 'Estate A Gate', zone: 'Estate A' },
  { id: 'estate-a-centre', name: 'Estate A Community Centre', zone: 'Estate A' },
  { id: 'estate-b-gate', name: 'Estate B Gate', zone: 'Estate B' },
  { id: 'estate-b-centre', name: 'Estate B Community Centre', zone: 'Estate B' },
  { id: 'clinic-junction', name: 'Clinic Junction', zone: 'Community' },
  { id: 'church-road', name: 'Church Road', zone: 'Community' },
]

export const VEHICLES: Vehicle[] = [
  {
    id: 'bus-04', label: 'Bus 04', type: 'Bus', seats: 7, zones: ['Community', 'Estate A', 'Estate B'],
    driver: 'Musa', approvedDrivers: ['Musa'], status: 'free', tripsToday: 9, fullness: 44,
    busyHours: [2, 5, 7, 8, 6, 3, 2, 4, 5, 3, 1, 0],
    activity: [
      { time: '6:10 am', driver: 'Musa', event: 'Started shift at Main Gate' },
      { time: '7:05 am', driver: 'Musa', event: 'Market Junction to Main Gate · 2 of 7 seats' },
      { time: '7:42 am', driver: 'Musa', event: 'Main Gate to Clinic Junction · 3 of 7 seats' },
      { time: '9:20 am', driver: 'Musa', event: 'Estate A Gate to Main Gate · 6 of 7 seats' },
    ],
  },
  {
    id: 'bus-11', label: 'Bus 11', type: 'Bus', seats: 7, zones: ['Community', 'Estate A', 'Estate B'],
    driver: 'Tunde', approvedDrivers: ['Tunde'], status: 'on-trip', tripsToday: 8, fullness: 71,
    busyHours: [1, 4, 8, 9, 5, 3, 2, 3, 6, 4, 2, 0],
    activity: [
      { time: '6:25 am', driver: 'Tunde', event: 'Started shift at Market Junction' },
      { time: '7:15 am', driver: 'Tunde', event: 'Market Junction to Main Gate · 6 of 7 seats' },
      { time: '8:30 am', driver: 'Tunde', event: 'Main Gate to Estate B Gate · 5 of 7 seats' },
    ],
  },
  {
    id: 'bus-07', label: 'Bus 07', type: 'Bus', seats: 7, zones: ['Community', 'Estate A', 'Estate B'],
    driver: 'Femi', approvedDrivers: ['Femi'], status: 'free', tripsToday: 6, fullness: 63,
    busyHours: [0, 2, 6, 7, 4, 2, 1, 2, 4, 3, 1, 0],
    activity: [
      { time: '6:40 am', driver: 'Femi', event: 'Started shift at Main Gate' },
      { time: '7:50 am', driver: 'Femi', event: 'Main Gate to Church Road · 4 of 7 seats' },
    ],
  },
  {
    id: 'keke-02', label: 'Keke 02', type: 'Keke', seats: 3, zones: ['Estate A'],
    driver: 'Chidi', approvedDrivers: ['Chidi'], status: 'free', tripsToday: 5, fullness: 80,
    note: 'This keke serves Estate A only.',
    busyHours: [0, 1, 3, 4, 2, 1, 1, 2, 3, 2, 1, 0],
    activity: [
      { time: '7:00 am', driver: 'Chidi', event: 'Started shift at Estate A Gate' },
      { time: '7:35 am', driver: 'Chidi', event: 'Estate A Gate to Estate A Community Centre · 3 of 3 seats' },
    ],
  },
  {
    id: 'keke-03', label: 'Keke 03', type: 'Keke', seats: 3, zones: ['Community', 'Estate A', 'Estate B'],
    driver: 'Emeka', approvedDrivers: ['Emeka'], status: 'on-trip', tripsToday: 7, fullness: 58,
    serviceDue: 'Routine service due this week',
    busyHours: [1, 3, 6, 7, 4, 2, 2, 3, 5, 3, 1, 0],
    activity: [
      { time: '6:15 am', driver: 'Emeka', event: 'Started shift at Clinic Junction' },
      { time: '8:05 am', driver: 'Emeka', event: 'Clinic Junction to Main Gate · 2 of 3 seats' },
    ],
  },
  {
    id: 'keke-05', label: 'Keke 05', type: 'Keke', seats: 3, zones: ['Community', 'Estate A', 'Estate B'],
    driver: 'Bayo', approvedDrivers: ['Bayo'], status: 'idle', tripsToday: 3, fullness: 50,
    busyHours: [0, 0, 1, 2, 1, 1, 0, 1, 2, 1, 0, 0],
    activity: [
      { time: '7:10 am', driver: 'Bayo', event: 'Started shift at Main Gate' },
      { time: '8:40 am', driver: 'Bayo', event: 'Main Gate to Market Junction · 1 of 3 seats' },
    ],
  },
  {
    id: 'keke-08', label: 'Keke 08', type: 'Keke', seats: 3, zones: ['Estate B'],
    driver: 'Segun', approvedDrivers: ['Segun'], status: 'idle', tripsToday: 2, fullness: 47,
    note: 'This keke serves Estate B only.',
    busyHours: [0, 0, 1, 2, 1, 0, 1, 1, 2, 1, 0, 0],
    activity: [
      { time: '7:20 am', driver: 'Segun', event: 'Started shift at Estate B Gate' },
    ],
  },
  {
    id: 'okada-01', label: 'Okada 01', type: 'Okada', seats: 1, zones: ['Community'],
    driver: 'No driver assigned', approvedDrivers: [], status: 'offline', tripsToday: 0, fullness: 0,
    recordsOnly: true,
    note: 'Community only, no estates. Appears in records and permission rules only. Not requestable in this concept.',
    busyHours: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    activity: [],
  },
]

export const INITIAL_QUEUE: RideRequest[] = [
  { id: 'R-1042', pickup: 'Market Junction', destination: 'Main Gate', vehicleType: 'Bus', passengers: 2, share: true, waitMinutes: 12, status: 'requested', source: 'app' },
  { id: 'R-1043', pickup: 'Market Junction', destination: 'Main Gate', vehicleType: 'Bus', passengers: 1, share: true, waitMinutes: 9, status: 'requested', source: 'caller' },
  { id: 'R-1044', pickup: 'Estate A Gate', destination: 'Main Gate', vehicleType: 'Bus', passengers: 3, share: false, waitMinutes: 5, status: 'requested', source: 'app' },
  { id: 'R-1045', pickup: 'Clinic Junction', destination: 'Church Road', vehicleType: 'Keke', passengers: 2, share: true, waitMinutes: 2, status: 'requested', source: 'walk-up' },
]

export const NOTICES: Notice[] = [
  { id: 'N-01', kind: 'flood', title: 'Flooding on Church Road', body: 'Flooding on Church Road. Some pickups are unavailable.', time: 'Today, 6:50 am', active: false },
  { id: 'N-02', kind: 'hours', title: 'Extended hours this Friday', body: 'ISECOM has announced service until 11pm this Friday.', time: 'Yesterday, 4:15 pm', active: false },
  { id: 'N-03', kind: 'pickup', title: 'Clinic Junction pickup closed', body: 'Clinic Junction pickup is closed until further notice. Please use Main Gate.', time: 'Monday, 9:05 am', active: false },
]

export const INSIGHTS = [
  {
    id: 'idle', title: 'Idle at peak',
    text: '3 of 8 vehicles were not working between 7:00 and 9:00 on Tuesday.',
    why: 'Demand is highest at that time.',
    data: ['Vehicles working: 5 of 8', 'Vehicles not working: Keke 05, Keke 08, Okada 01', 'Requests in the same window: 46', 'Busiest 30 minutes: 7:30 to 8:00 am'],
  },
  {
    id: 'unserved', title: 'Unserved demand',
    text: '14 requests from Market Junction between 7:30 and 8:30 this week got no vehicle.',
    why: 'These are journeys lost to other modes.',
    data: ['Monday: 2', 'Tuesday: 4', 'Wednesday: 3', 'Thursday: 3', 'Friday: 2', 'Most affected hour: 7:30 to 8:00 am'],
  },
  {
    id: 'part-full', title: 'Part-full trips',
    text: 'Bus 04 left 6 of 9 morning trips with fewer than half its seats filled.',
    why: 'Grouped requests could fill them.',
    data: ['Morning trips: 9', 'Trips under half full: 6', 'Seats on Bus 04: 7', 'Average seats used on those 6 trips: 2'],
  },
  {
    id: 'service', title: 'Service reminder',
    text: 'Keke 03 is due for its routine service this week.',
    why: 'It avoids a breakdown at peak time.',
    data: ['Vehicle: Keke 03', 'Driver today: Emeka', 'Trips today: 7', 'Last routine service: 8 weeks ago'],
  },
]

export const SCREEN_INVENTORY: ScreenItem[] = [
  { id: 'L0', name: 'Demo launcher', user: 'All', device: 'Phone and laptop', priority: 'Must', path: '/' },
  { id: 'R1', name: 'Choose vehicle and pickup point', user: 'Resident', device: 'Phone', priority: 'Must', path: '/resident/request' },
  { id: 'R2', name: 'Destination, passengers and review', user: 'Resident', device: 'Phone', priority: 'Must', path: '/resident/review' },
  { id: 'R3', name: 'Request status: waiting and still looking', user: 'Resident', device: 'Phone', priority: 'Must', path: '/resident/status' },
  { id: 'R4', name: 'Request status: accepted and on the way', user: 'Resident', device: 'Phone', priority: 'Must', path: '/resident/status/accepted' },
  { id: 'R5', name: 'Service notice, such as flooding or extended hours', user: 'Resident', device: 'Phone', priority: 'Should', path: '/resident/notices' },
  { id: 'D1', name: 'Go online and choose vehicle', user: 'Driver', device: 'Phone', priority: 'Should', path: '/driver' },
  { id: 'D2', name: 'Incoming request', user: 'Driver', device: 'Phone', priority: 'Must', path: '/driver/requests' },
  { id: 'D3', name: 'Active trip, including a shared pickup', user: 'Driver', device: 'Phone', priority: 'Must', path: '/driver/trip' },
  { id: 'D4', name: 'My day summary', user: 'Driver', device: 'Phone', priority: 'Could', path: '/driver/day' },
  { id: 'DS1', name: 'Request queue and vehicle list', user: 'Dispatcher', device: 'Laptop or tablet', priority: 'Must', path: '/dispatch' },
  { id: 'DS2', name: 'Create request for a caller', user: 'Dispatcher', device: 'Laptop or tablet', priority: 'Should', path: '/dispatch/create' },
  { id: 'O1', name: 'Fleet today', user: 'Owner', device: 'Laptop and phone', priority: 'Must', path: '/owner' },
  { id: 'O2', name: 'Vehicle detail and activity log', user: 'Owner', device: 'Laptop and phone', priority: 'Must', path: '/owner/vehicles/bus-04' },
  { id: 'O3', name: 'Insights', user: 'Owner', device: 'Laptop and phone', priority: 'Must', path: '/owner/insights' },
  { id: 'O4', name: 'Monthly report', user: 'Owner', device: 'Laptop', priority: 'Could', path: '/owner/report' },
  { id: 'M1', name: 'Service summary', user: 'Management', device: 'Laptop', priority: 'Should', path: '/management' },
]

export const MICROCOPY: { screen: string; situation: string; wording: string }[] = [
  { screen: 'Start', situation: 'First use', wording: 'We only ask for your phone number so the dispatcher can reach you.' },
  { screen: 'Start', situation: 'Outside hours', wording: 'Service has ended for tonight. It normally runs until about 10pm.' },
  { screen: 'Request', situation: 'Nearest pickup', wording: 'Nearest to you: Main Gate.' },
  { screen: 'Request', situation: 'Estate-specific keke', wording: 'This keke serves Estate A only.' },
  { screen: 'Request', situation: 'Invalid choice', wording: 'This vehicle does not serve that estate. Please choose another option.' },
  { screen: 'Request', situation: 'Okada rule', wording: 'Okadas are not requestable in this concept.' },
  { screen: 'Review', situation: 'Sharing', wording: 'Happy to share with others going the same way?' },
  { screen: 'Review', situation: 'Submit', wording: 'Send my request' },
  { screen: 'Status', situation: 'Request submitted', wording: 'Requested. We are finding a driver.' },
  { screen: 'Status', situation: 'Driver accepted', wording: 'A driver has accepted your request.' },
  { screen: 'Status', situation: 'On the way', wording: 'The driver is on the way.' },
  { screen: 'Status', situation: 'Waiting a long time', wording: 'Still looking. You can keep waiting, call the dispatcher, or cancel.' },
  { screen: 'Status', situation: 'No vehicle available', wording: 'No vehicle is available for this pickup right now. Please call the dispatcher.' },
  { screen: 'Status', situation: 'Cancelled before acceptance', wording: 'Your request has been cancelled. No vehicle was sent.' },
  { screen: 'Status', situation: 'Cancelled after acceptance', wording: 'Your request has been cancelled. We have told the driver.' },
  { screen: 'Status', situation: 'Completed', wording: 'Journey completed. Thank you for using the service.' },
  { screen: 'Status', situation: 'No connection', wording: 'No connection. Your request will send when you are back online.' },
  { screen: 'Notices', situation: 'Flood notice', wording: 'Flooding on Church Road. Some pickups are unavailable.' },
  { screen: 'Notices', situation: 'Extended hours', wording: 'ISECOM has announced service until 11pm this Friday.' },
  { screen: 'All resident screens', situation: 'Human help', wording: 'Call the dispatcher' },
  { screen: 'Driver', situation: 'Privacy', wording: 'Your trips are seen by the dispatcher and this vehicle’s owner only.' },
  { screen: 'Driver', situation: 'Not approved', wording: 'You are not approved for this vehicle. Please choose another one.' },
  { screen: 'Driver', situation: 'Request taken', wording: 'This request was taken by another driver.' },
  { screen: 'Driver', situation: 'Shared pickup', wording: '2 more passengers are going the same way. Add them?' },
  { screen: 'Driver', situation: 'Weak network', wording: 'Last known state shown. Your actions will send when you are back online.' },
  { screen: 'Dispatch', situation: 'Long wait', wording: 'Long wait. Please act on this request first.' },
  { screen: 'Dispatch', situation: 'Last updated', wording: 'Last updated just now. On a weak connection this shows the last known state.' },
  { screen: 'Dispatch', situation: 'Assisted request', wording: 'Request added for a caller. It is now in the queue.' },
  { screen: 'Owner', situation: 'Reassurance', wording: 'Only you can see this.' },
  { screen: 'Owner', situation: 'Empty state', wording: 'We are building your baseline. Come back after a few days of trips.' },
  { screen: 'Owner', situation: 'Insight', wording: 'Why it matters' },
  { screen: 'Management', situation: 'Scope', wording: 'Service-level summaries only. No owner fleet data is shown here.' },
  { screen: 'Launcher', situation: 'Concept banner', wording: 'Concept: fictional data. Not a live service.' },
]

export const PALETTE = [
  { name: 'Ink', hex: '#17283B', use: 'Body text and headings' },
  { name: 'Vehicle blue', hex: '#1D5B96', use: 'Primary actions, drawn from the blue vehicles' },
  { name: 'Deep blue', hex: '#12406E', use: 'Pressed states and dark panels' },
  { name: 'Proposal red', hex: '#8A2F2B', use: 'Section headings and urgent notices only' },
  { name: 'Warm paper', hex: '#F7F6F2', use: 'Page background' },
  { name: 'Light grey', hex: '#EEF1F3', use: 'Panels and cards, from the proposal documents' },
  { name: 'Quiet green', hex: '#2E6B4F', use: 'Accepted and available, always with a word' },
  { name: 'Waiting amber', hex: '#9A6217', use: 'Waiting and still looking, always with a word' },
]

export const SCENARIO_LABELS: Record<Scenario, string> = {
  normal: 'Normal day',
  'still-looking': 'Still looking after a while',
  'no-vehicle': 'No vehicle available',
  'outside-hours': 'Outside operating hours',
  'weak-connection': 'No connection',
  flood: 'Flooding on Church Road',
  'extended-hours': 'Extended hours announced',
}

export const HOURS = ['6a', '7a', '8a', '9a', '10a', '11a', '12p', '1p', '3p', '5p', '7p', '9p']

export const HEAT_ROWS = [
  { name: 'Main Gate', values: [3, 9, 8, 4, 2, 2, 3, 2, 3, 6, 7, 2] },
  { name: 'Market Junction', values: [4, 10, 10, 5, 2, 1, 2, 2, 3, 5, 6, 1] },
  { name: 'Estate A Gate', values: [2, 7, 6, 3, 1, 1, 1, 1, 2, 4, 5, 1] },
  { name: 'Estate B Gate', values: [1, 5, 5, 2, 1, 1, 1, 1, 1, 3, 4, 1] },
  { name: 'Clinic Junction', values: [1, 3, 4, 3, 2, 2, 3, 2, 2, 3, 2, 0] },
  { name: 'Church Road', values: [1, 4, 4, 2, 1, 1, 1, 1, 2, 3, 2, 0] },
]

export const ROLE_INFO: Record<Role, { title: string; blurb: string; device: string }> = {
  resident: { title: 'Resident', blurb: 'Request a bus or keke, then follow honest status.', device: 'Phone' },
  driver: { title: 'Driver', blurb: 'Accept a request with one tap and finish the trip.', device: 'Phone' },
  dispatcher: { title: 'Dispatcher', blurb: 'See waiting requests and available vehicles on one screen.', device: 'Laptop or tablet' },
  owner: { title: 'Fleet owner', blurb: 'See how your vehicles worked today, in plain language.', device: 'Laptop and phone' },
  management: { title: 'ISECOM management', blurb: 'Service-level summaries and the rules behind them.', device: 'Laptop' },
}

export function pickupByName(name: string): PickupPoint | undefined {
  return PICKUP_POINTS.find((p) => p.name === name)
}

export function destinationByName(name: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.name === name)
}

export function vehicleById(id: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.id === id)
}
