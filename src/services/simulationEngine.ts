import { Bus, BusLocation, Route, Stop } from '../types';
import { ROUTES, INITIAL_BUSES, INITIAL_BUS_LOCATIONS, STOPS } from '../data/mockTransitData';

type LocationListener = (locations: Record<string, BusLocation>, buses: Bus[]) => void;

/**
 * Calculates geodesic distance between two coordinate pairs using Haversine formula (in meters)
 */
export function calculateDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3; // Earth radius in meters
  const phi1 = (lat1 * Math.PI) / 180;
  const phi2 = (lat2 * Math.PI) / 180;
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

/**
 * Calculates compass heading bearing from point 1 to point 2 (0-360 degrees)
 */
export function calculateBearing(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const y = Math.sin(((lon2 - lon1) * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180);
  const x =
    Math.cos((lat1 * Math.PI) / 180) * Math.sin((lat2 * Math.PI) / 180) -
    Math.sin((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.cos(((lon2 - lon1) * Math.PI) / 180);
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
}

interface StopProjection {
  stopId: string;
  name: string;
  localName?: string;
  lat: number;
  lng: number;
  stopIndex: number;
  distanceAlongRoute: number; // distance in meters from route origin
}

interface RouteCache {
  route: Route;
  segmentLengths: number[];
  cumulativeDistances: number[];
  totalLengthMeters: number;
  stopsOnRoute: StopProjection[];
}

interface BusSimulationState {
  distanceAlongRoute: number; // in meters (0 <= distance <= totalLengthMeters)
  direction: 1 | -1; // 1 = forward (origin -> dest), -1 = backward (dest -> origin)
  currentSpeedKmh: number;
  targetSpeedKmh: number;
  isDwell: boolean;
  dwellRemainingMs: number;
  lastDwellStopId: string | null;
  lastDwellTime: number;
}

class TransitSimulationEngine {
  private buses: Bus[] = [...INITIAL_BUSES];
  private locations: Record<string, BusLocation> = { ...INITIAL_BUS_LOCATIONS };
  private listeners: Set<LocationListener> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning: boolean = true;
  private speedMultiplier: number = 2; // Default 2x for smooth, responsive presentation
  private routesCache: Map<string, RouteCache> = new Map();
  private busStateMap: Map<string, BusSimulationState> = new Map();

  constructor() {
    this.precomputeRouteGeometries();
    this.initFleetState();
    this.start();
  }

  /**
   * Precomputes exact segment lengths, cumulative route distances, and projected stop positions
   */
  private precomputeRouteGeometries() {
    ROUTES.forEach(route => {
      const path = route.pathCoordinates;
      if (!path || path.length < 2) return;

      const segmentLengths: number[] = [];
      const cumulativeDistances: number[] = [0];
      let totalLength = 0;

      for (let i = 0; i < path.length - 1; i++) {
        const segDist = calculateDistanceMeters(path[i][0], path[i][1], path[i + 1][0], path[i + 1][1]);
        segmentLengths.push(segDist);
        totalLength += segDist;
        cumulativeDistances.push(totalLength);
      }

      // Map each route stop to its exact distance along the route path
      const stopsOnRoute: StopProjection[] = route.stops.map((stop, stopIdx) => {
        // Find closest point on path for this stop
        let bestDistAlongPath = 0;
        let minDistanceToPath = Infinity;

        for (let i = 0; i < path.length - 1; i++) {
          const segStart = path[i];
          const segEnd = path[i + 1];
          const segLength = segmentLengths[i];
          const cumStart = cumulativeDistances[i];

          // Sample 5 points along each segment for projection accuracy
          for (let sample = 0; sample <= 4; sample++) {
            const ratio = sample / 4;
            const sLat = segStart[0] + ratio * (segEnd[0] - segStart[0]);
            const sLng = segStart[1] + ratio * (segEnd[1] - segStart[1]);
            const d = calculateDistanceMeters(stop.lat, stop.lng, sLat, sLng);

            if (d < minDistanceToPath) {
              minDistanceToPath = d;
              bestDistAlongPath = cumStart + ratio * segLength;
            }
          }
        }

        // Fallback or ensure strictly increasing stop distances
        const proportionalFallback = (stopIdx / Math.max(1, route.stops.length - 1)) * totalLength;
        const finalDist = (minDistanceToPath < 600) ? bestDistAlongPath : proportionalFallback;

        return {
          stopId: stop.stopId,
          name: stop.name,
          localName: stop.localName,
          lat: stop.lat,
          lng: stop.lng,
          stopIndex: stopIdx,
          distanceAlongRoute: finalDist
        };
      });

      // Ensure stop projections are monotonically ascending along the route corridor
      stopsOnRoute.sort((a, b) => a.stopIndex - b.stopIndex);
      for (let s = 1; s < stopsOnRoute.length; s++) {
        if (stopsOnRoute[s].distanceAlongRoute <= stopsOnRoute[s - 1].distanceAlongRoute) {
          stopsOnRoute[s].distanceAlongRoute = stopsOnRoute[s - 1].distanceAlongRoute + 50;
        }
      }
      // Clamp final stop to totalLength
      if (stopsOnRoute.length > 0) {
        stopsOnRoute[0].distanceAlongRoute = 0;
        stopsOnRoute[stopsOnRoute.length - 1].distanceAlongRoute = totalLength;
      }

      this.routesCache.set(route.id, {
        route,
        segmentLengths,
        cumulativeDistances,
        totalLengthMeters: totalLength,
        stopsOnRoute
      });
    });
  }

  /**
   * Initializes initial spaced positions for all buses along their designated routes
   */
  private initFleetState() {
    this.buses.forEach((bus, busIdx) => {
      const cache = this.routesCache.get(bus.routeId);
      if (!cache || cache.totalLengthMeters === 0) return;

      // Stagger buses on the same route evenly
      const sameRouteBuses = this.buses.filter(b => b.routeId === bus.routeId);
      const subIdx = sameRouteBuses.findIndex(b => b.id === bus.id);
      const fraction = ((subIdx + 0.3) / sameRouteBuses.length) % 1.0;
      const initialDist = fraction * cache.totalLengthMeters;

      let targetSpeed = 34; // default
      if (bus.vehicleType === 'AC Electric') targetSpeed = 44;
      else if (bus.vehicleType === 'CNG Low-Floor') targetSpeed = 36;
      else targetSpeed = 30;

      this.busStateMap.set(bus.id, {
        distanceAlongRoute: initialDist,
        direction: subIdx % 2 === 0 ? 1 : 1,
        currentSpeedKmh: targetSpeed,
        targetSpeedKmh: targetSpeed,
        isDwell: false,
        dwellRemainingMs: 0,
        lastDwellStopId: null,
        lastDwellTime: 0
      });
    });

    // Run an initial tick to populate initial locations accurately
    this.tick(100);
  }

  public subscribe(listener: LocationListener): () => void {
    this.listeners.add(listener);
    listener(this.locations, this.buses);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getBuses(): Bus[] {
    return [...this.buses];
  }

  public getLocations(): Record<string, BusLocation> {
    return { ...this.locations };
  }

  public isSimulating(): boolean {
    return this.isRunning;
  }

  public getSpeedMultiplier(): number {
    return this.speedMultiplier;
  }

  public setSpeedMultiplier(mult: number) {
    this.speedMultiplier = Math.max(0.5, Math.min(15, mult));
  }

  public start() {
    if (this.intervalId) return;
    this.isRunning = true;
    const TICK_MS = 800; // Fast 800ms simulation loop for fluid live animations
    this.intervalId = setInterval(() => {
      this.tick(TICK_MS);
    }, TICK_MS);
  }

  public pause() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    this.notify();
  }

  public toggleSimulation() {
    if (this.isRunning) {
      this.pause();
    } else {
      this.start();
    }
  }

  public setBusSpeed(busId: string, speedKmh: number) {
    const state = this.busStateMap.get(busId);
    if (state) {
      state.targetSpeedKmh = speedKmh;
      state.currentSpeedKmh = speedKmh;
    }
    if (this.locations[busId]) {
      this.locations[busId].speedKmh = speedKmh;
    }
    this.notify();
  }

  public setBusDelay(busId: string, delayMinutes: number) {
    this.buses = this.buses.map(b => {
      if (b.id === busId) {
        return {
          ...b,
          delayMinutes,
          status: delayMinutes > 3 ? 'delayed' : 'on_time'
        };
      }
      return b;
    });
    this.notify();
  }

  public setBusOccupancy(busId: string, percent: number) {
    let level: Bus['currentOccupancy'] = 'Low (Seats Avail)';
    if (percent > 75) level = 'High (Crowded)';
    else if (percent > 45) level = 'Medium (Standing)';

    this.buses = this.buses.map(b => {
      if (b.id === busId) {
        return { ...b, occupancyPercent: percent, currentOccupancy: level };
      }
      return b;
    });
    this.notify();
  }

  public resetAllBuses() {
    this.initFleetState();
    this.notify();
  }

  /**
   * Main Physics Tick Engine: Advances every bus along its polyline path
   */
  private tick(deltaMs: number) {
    const now = Date.now();
    const dtSeconds = (deltaMs / 1000) * this.speedMultiplier;
    const updatedLocations: Record<string, BusLocation> = { ...this.locations };

    this.buses.forEach(bus => {
      const cache = this.routesCache.get(bus.routeId);
      if (!cache || cache.totalLengthMeters === 0) return;

      const state = this.busStateMap.get(bus.id);
      if (!state) return;

      const { route, cumulativeDistances, totalLengthMeters, stopsOnRoute } = cache;
      const pathCoords = route.pathCoordinates;

      // 1. DWELL HANDLING (Stopped at bus station / passenger boarding)
      if (state.isDwell) {
        state.dwellRemainingMs -= deltaMs * this.speedMultiplier;
        state.currentSpeedKmh = 0;

        // Occasional passenger crowd fluctuation during station dwell
        if (Math.random() < 0.2) {
          const deltaPass = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 4) + 1);
          const newOccupancy = Math.max(15, Math.min(95, bus.occupancyPercent + deltaPass));
          let level: Bus['currentOccupancy'] = 'Low (Seats Avail)';
          if (newOccupancy > 75) level = 'High (Crowded)';
          else if (newOccupancy > 45) level = 'Medium (Standing)';
          bus.occupancyPercent = newOccupancy;
          bus.currentOccupancy = level;
        }

        if (state.dwellRemainingMs <= 0) {
          state.isDwell = false;
          state.dwellRemainingMs = 0;
          state.currentSpeedKmh = Math.min(18, state.targetSpeedKmh * 0.4); // Initial acceleration
          bus.status = 'in_transit';
        }
      }

      // 2. IDENTIFY UPCOMING AND PREVIOUS STOPS ALONG CURRENT DIRECTION
      let upcomingStop: StopProjection = stopsOnRoute[stopsOnRoute.length - 1];
      let prevStop: StopProjection = stopsOnRoute[0];
      let nextStopIdx = stopsOnRoute.length - 1;
      let currentStopIdx = 0;

      if (state.direction === 1) {
        // Moving forward (0 -> totalLength)
        for (let i = 0; i < stopsOnRoute.length; i++) {
          const stop = stopsOnRoute[i];
          if (stop.distanceAlongRoute >= state.distanceAlongRoute - 10) {
            upcomingStop = stop;
            nextStopIdx = i;
            currentStopIdx = Math.max(0, i - 1);
            prevStop = stopsOnRoute[currentStopIdx];
            break;
          }
        }
      } else {
        // Moving backward (totalLength -> 0)
        for (let i = stopsOnRoute.length - 1; i >= 0; i--) {
          const stop = stopsOnRoute[i];
          if (stop.distanceAlongRoute <= state.distanceAlongRoute + 10) {
            upcomingStop = stop;
            nextStopIdx = i;
            currentStopIdx = Math.min(stopsOnRoute.length - 1, i + 1);
            prevStop = stopsOnRoute[currentStopIdx];
            break;
          }
        }
      }

      const distToNextStopMeters = Math.abs(upcomingStop.distanceAlongRoute - state.distanceAlongRoute);

      // 3. ARRIVAL AT STOP & DWELL TRIGGER
      if (!state.isDwell) {
        const arrivalThreshold = 18; // 18 meters
        const isNewStop = state.lastDwellStopId !== upcomingStop.stopId;
        const cooldownPassed = (now - state.lastDwellTime) > 6000;

        if (distToNextStopMeters <= arrivalThreshold && isNewStop && cooldownPassed) {
          // Arrived at bus stop!
          state.isDwell = true;
          state.dwellRemainingMs = 3200 + Math.random() * 2400; // 3.2s to 5.6s dwell
          state.lastDwellStopId = upcomingStop.stopId;
          state.lastDwellTime = now;
          state.currentSpeedKmh = 0;
          bus.status = 'boarding';
        } else if (distToNextStopMeters <= 100) {
          // Approaching stop deceleration
          state.currentSpeedKmh = Math.max(10, state.currentSpeedKmh * 0.92);
          bus.status = 'approaching_stop';
        } else {
          // Open road acceleration towards target speed
          state.currentSpeedKmh = Math.min(state.targetSpeedKmh, state.currentSpeedKmh + 5 * dtSeconds);
          bus.status = bus.delayMinutes > 3 ? 'delayed' : 'in_transit';
        }
      }

      // 4. POSITION ADVANCE ALONG ROUTE POLYLINE
      if (!state.isDwell) {
        const speedMps = (state.currentSpeedKmh * 1000) / 3600;
        state.distanceAlongRoute += state.direction * speedMps * dtSeconds;

        // Terminal Turnarounds
        if (state.distanceAlongRoute >= totalLengthMeters) {
          state.distanceAlongRoute = totalLengthMeters;
          state.direction = -1;
          bus.direction = 'backward';
          state.isDwell = true;
          state.dwellRemainingMs = 5000; // Terminal layover dwell
          state.lastDwellStopId = upcomingStop.stopId;
          state.lastDwellTime = now;
          bus.status = 'boarding';
        } else if (state.distanceAlongRoute <= 0) {
          state.distanceAlongRoute = 0;
          state.direction = 1;
          bus.direction = 'forward';
          state.isDwell = true;
          state.dwellRemainingMs = 5000; // Terminal layover dwell
          state.lastDwellStopId = upcomingStop.stopId;
          state.lastDwellTime = now;
          bus.status = 'boarding';
        }
      }

      // 5. INTERPOLATE EXACT LATITUDE / LONGITUDE & BEARING
      const currentDist = Math.max(0, Math.min(totalLengthMeters, state.distanceAlongRoute));
      let segIdx = 0;

      for (let i = 0; i < cumulativeDistances.length - 1; i++) {
        if (currentDist >= cumulativeDistances[i] && currentDist <= cumulativeDistances[i + 1]) {
          segIdx = i;
          break;
        }
      }

      const p1 = pathCoords[segIdx];
      const p2 = pathCoords[Math.min(segIdx + 1, pathCoords.length - 1)];
      const segLen = Math.max(1, cumulativeDistances[segIdx + 1] - cumulativeDistances[segIdx]);
      const segRatio = Math.max(0, Math.min(1, (currentDist - cumulativeDistances[segIdx]) / segLen));

      const curLat = p1[0] + segRatio * (p2[0] - p1[0]);
      const curLng = p1[1] + segRatio * (p2[1] - p1[1]);

      // Calculate instantaneous bearing based on travel direction
      let bearing = 0;
      if (state.direction === 1) {
        bearing = calculateBearing(p1[0], p1[1], p2[0], p2[1]);
      } else {
        bearing = calculateBearing(p2[0], p2[1], p1[0], p1[1]);
      }

      // 6. REAL-TIME TELEMETRY METRICS (ETA, Speed, Remaining Stops)
      const effectiveSpeed = state.isDwell
        ? 0
        : Math.max(8, Math.round(state.currentSpeedKmh + Math.sin(now / 2000 + segIdx) * 2));

      const speedMps = Math.max(2.5, (effectiveSpeed * 1000) / 3600);
      const legEtaSec = Math.round(distToNextStopMeters / speedMps) + (bus.delayMinutes * 60);

      const etaSeconds = state.isDwell ? 0 : Math.max(5, legEtaSec);

      const stopsRemaining = state.direction === 1
        ? Math.max(1, stopsOnRoute.length - 1 - nextStopIdx)
        : Math.max(1, nextStopIdx);

      const stopSpanMeters = Math.max(10, Math.abs(upcomingStop.distanceAlongRoute - prevStop.distanceAlongRoute));
      const progressBetweenStops = Math.max(0, Math.min(1, 1 - (distToNextStopMeters / stopSpanMeters)));

      updatedLocations[bus.id] = {
        id: `loc-${bus.id}`,
        busId: bus.id,
        lat: curLat,
        lng: curLng,
        bearing: Math.round(bearing),
        speedKmh: effectiveSpeed,
        timestamp: now,
        nextStopId: upcomingStop.stopId,
        nextStopName: upcomingStop.name,
        nextStopIndex: nextStopIdx,
        etaNextStopSeconds: etaSeconds,
        stopsRemaining,
        currentStopIndex: currentStopIdx,
        distanceToNextStopMeters: Math.round(distToNextStopMeters),
        progressBetweenStops,
        simulated: true
      };

      bus.lastUpdated = now;
    });

    this.locations = updatedLocations;
    this.notify();
  }

  private notify() {
    this.listeners.forEach(fn => fn(this.locations, this.buses));
  }
}

export const simulationEngine = new TransitSimulationEngine();

