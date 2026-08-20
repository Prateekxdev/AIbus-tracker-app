export interface City {
  id: string;
  name: string;
  state: string;
  centerLat: number;
  centerLng: number;
  zoom: number;
  transportAuthority: string;
  tagline: string;
  totalBuses: number;
  activeRoutes: number;
  onTimeRate: number;
}

export interface Stop {
  id: string;
  cityId: string;
  name: string;
  localName?: string;
  lat: number;
  lng: number;
  zone: string;
  amenities: string[];
}

export interface RouteStop {
  stopId: string;
  name: string;
  localName?: string;
  lat: number;
  lng: number;
  order: number;
  distanceKmFromStart: number;
  typicalMinsFromPrev: number;
}

export interface Route {
  id: string;
  routeNumber: string;
  cityId: string;
  name: string;
  type: 'BRTS' | 'City Regular' | 'EV Express' | 'Mini Bus';
  originStopId: string;
  originName: string;
  destinationStopId: string;
  destinationName: string;
  frequencyMins: number;
  operatingHours: string;
  fareRange: string;
  isPopular: boolean;
  color: string;
  stops: RouteStop[];
  pathCoordinates: [number, number][]; // [lat, lng] array
}

export type OccupancyLevel = 'Low (Seats Avail)' | 'Medium (Standing)' | 'High (Crowded)';

export type BusStatus = 'on_time' | 'delayed' | 'approaching_stop' | 'in_transit' | 'boarding' | 'idle';

export interface Bus {
  id: string;
  busNumber: string; // RTO plate e.g. MP-09-FA-2024
  displayNumber: string; // Route number shown on board e.g. 101-A
  routeId: string;
  cityId: string;
  vehicleType: 'AC Electric' | 'Diesel Standard' | 'CNG Low-Floor';
  capacity: number;
  currentOccupancy: OccupancyLevel;
  occupancyPercent: number;
  status: BusStatus;
  delayMinutes: number;
  driverName: string;
  driverContact: string;
  direction: 'forward' | 'backward';
  isAc: boolean;
  baseFare: number;
  lastUpdated: number;
}

export interface BusLocation {
  id: string;
  busId: string;
  lat: number;
  lng: number;
  bearing: number; // 0-360 degrees
  speedKmh: number;
  timestamp: number;
  nextStopId: string;
  nextStopName: string;
  nextStopIndex: number;
  etaNextStopSeconds: number;
  stopsRemaining: number;
  currentStopIndex: number;
  distanceToNextStopMeters: number;
  progressBetweenStops: number; // 0.0 to 1.0
  simulated: boolean;
}

export interface LiveBusData extends Bus {
  location?: BusLocation;
  route?: Route;
}

export interface CommuterLocation {
  lat: number;
  lng: number;
  accuracyMeters?: number;
  address?: string;
}

export interface SearchFilters {
  query: string;
  routeType: string;
  onlyAc: boolean;
  onlyLowCrowd: boolean;
  cityId: string;
}
