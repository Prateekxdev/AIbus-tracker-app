import { Bus, BusLocation, City, Route, Stop, LiveBusData, SearchFilters } from '../types';
import { CITIES, STOPS, ROUTES } from '../data/mockTransitData';
import { simulationEngine } from './simulationEngine';

class BusTransitService {
  private cities: City[] = CITIES;
  private stops: Stop[] = STOPS;
  private routes: Route[] = ROUTES;

  public getCities(): City[] {
    return this.cities;
  }

  public getCityById(cityId: string): City | undefined {
    return this.cities.find(c => c.id === cityId);
  }

  public getRoutes(cityId?: string): Route[] {
    if (!cityId) return this.routes;
    return this.routes.filter(r => r.cityId === cityId);
  }

  public getRouteById(routeId: string): Route | undefined {
    return this.routes.find(r => r.id === routeId);
  }

  public getStops(cityId?: string): Stop[] {
    if (!cityId) return this.stops;
    return this.stops.filter(s => s.cityId === cityId);
  }

  public getStopById(stopId: string): Stop | undefined {
    return this.stops.find(s => s.id === stopId);
  }

  public getLiveBuses(cityId?: string): LiveBusData[] {
    const buses = simulationEngine.getBuses();
    const locations = simulationEngine.getLocations();

    const filtered = cityId ? buses.filter(b => b.cityId === cityId) : buses;

    return filtered.map(bus => {
      const location = locations[bus.id];
      const route = this.getRouteById(bus.routeId);
      return {
        ...bus,
        location,
        route
      };
    });
  }

  public getBusDetails(busId: string): LiveBusData | undefined {
    const buses = simulationEngine.getBuses();
    const bus = buses.find(b => b.id === busId);
    if (!bus) return undefined;

    const location = simulationEngine.getLocations()[bus.id];
    const route = this.getRouteById(bus.routeId);
    return {
      ...bus,
      location,
      route
    };
  }

  public searchBusesAndRoutes(filters: SearchFilters): {
    matchedRoutes: Route[];
    matchedBuses: LiveBusData[];
    matchedStops: Stop[];
  } {
    const q = filters.query.trim().toLowerCase();
    const cityId = filters.cityId;

    let routes = this.getRoutes(cityId);
    let buses = this.getLiveBuses(cityId);
    let stops = this.getStops(cityId);

    if (filters.routeType && filters.routeType !== 'all') {
      routes = routes.filter(r => r.type.toLowerCase().includes(filters.routeType.toLowerCase()));
      buses = buses.filter(b => b.route?.type.toLowerCase().includes(filters.routeType.toLowerCase()));
    }

    if (filters.onlyAc) {
      routes = routes.filter(r => r.type === 'BRTS' || r.type === 'EV Express');
      buses = buses.filter(b => b.isAc);
    }

    if (filters.onlyLowCrowd) {
      buses = buses.filter(b => b.currentOccupancy.includes('Low') || b.occupancyPercent < 45);
    }

    if (!q) {
      return {
        matchedRoutes: routes,
        matchedBuses: buses,
        matchedStops: stops.slice(0, 8)
      };
    }

    const matchedRoutes = routes.filter(r =>
      r.routeNumber.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.originName.toLowerCase().includes(q) ||
      r.destinationName.toLowerCase().includes(q) ||
      r.stops.some(s => s.name.toLowerCase().includes(q) || (s.localName && s.localName.toLowerCase().includes(q)))
    );

    const matchedBuses = buses.filter(b =>
      b.displayNumber.toLowerCase().includes(q) ||
      b.busNumber.toLowerCase().includes(q) ||
      b.route?.name.toLowerCase().includes(q) ||
      b.location?.nextStopName.toLowerCase().includes(q)
    );

    const matchedStops = stops.filter(s =>
      s.name.toLowerCase().includes(q) ||
      (s.localName && s.localName.toLowerCase().includes(q)) ||
      s.zone.toLowerCase().includes(q)
    );

    return { matchedRoutes, matchedBuses, matchedStops };
  }

  public findNearbyBuses(userLat: number, userLng: number, maxRadiusKm: number = 3): {
    nearbyStops: { stop: Stop; distanceMeters: number; approachingBuses: LiveBusData[] }[];
    nearbyBuses: { bus: LiveBusData; distanceMeters: number }[];
  } {
    const allStops = this.stops;
    const allBuses = this.getLiveBuses();

    const nearbyStopsWithDist = allStops
      .map(stop => {
        const dist = this.getDistanceMeters(userLat, userLng, stop.lat, stop.lng);
        return { stop, distanceMeters: Math.round(dist) };
      })
      .filter(s => s.distanceMeters <= maxRadiusKm * 1000)
      .sort((a, b) => a.distanceMeters - b.distanceMeters);

    const nearbyStops = nearbyStopsWithDist.map(item => {
      const approachingBuses = allBuses.filter(
        b => b.location?.nextStopId === item.stop.id || (b.route?.stops.some(rs => rs.stopId === item.stop.id))
      );
      return {
        stop: item.stop,
        distanceMeters: item.distanceMeters,
        approachingBuses
      };
    });

    const nearbyBuses = allBuses
      .filter(b => b.location)
      .map(bus => {
        const dist = this.getDistanceMeters(userLat, userLng, bus.location!.lat, bus.location!.lng);
        return { bus, distanceMeters: Math.round(dist) };
      })
      .filter(b => b.distanceMeters <= maxRadiusKm * 1000)
      .sort((a, b) => a.distanceMeters - b.distanceMeters);

    return { nearbyStops, nearbyBuses };
  }

  public getDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3;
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

  public formatEta(seconds: number): string {
    if (seconds <= 30) return 'Arriving now';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins === 0) return `${secs} sec`;
    if (mins < 60) return `${mins} min${mins > 1 ? 's' : ''}`;
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs}h ${remMins}m`;
  }
}

export const busService = new BusTransitService();
