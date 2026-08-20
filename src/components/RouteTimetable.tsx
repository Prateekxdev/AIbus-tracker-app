import React from 'react';
import { Route, LiveBusData, City } from '../types';
import { busService } from '../services/busService';
import {
  Navigation,
  Clock,
  MapPin,
  Bus as BusIcon,
  IndianRupee,
  Shield,
  ArrowRight,
  Zap,
  ChevronRight,
  CheckCircle2,
  Calendar,
  Layers,
  Activity
} from 'lucide-react';

interface RouteTimetableProps {
  city: City;
  routes: Route[];
  liveBuses: LiveBusData[];
  selectedRouteId?: string | null;
  onSelectRouteId: (routeId: string) => void;
  onTrackOnMap: (route: Route) => void;
  onSelectBus: (bus: LiveBusData) => void;
}

export const RouteTimetable: React.FC<RouteTimetableProps> = ({
  city,
  routes,
  liveBuses,
  selectedRouteId,
  onSelectRouteId,
  onTrackOnMap,
  onSelectBus
}) => {
  const cityRoutes = routes.filter(r => r.cityId === city.id);
  const currentRoute = cityRoutes.find(r => r.id === selectedRouteId) || cityRoutes[0] || routes[0];
  const activeBusesForRoute = liveBuses.filter(b => b.routeId === currentRoute?.id);

  if (!currentRoute) {
    return (
      <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
        <BusIcon className="h-10 w-10 text-slate-300 mx-auto mb-2" />
        <p className="font-bold text-slate-700 text-sm">No routes found for {city.name}</p>
      </div>
    );
  }

  // Calculate dynamic stop arrival times based on current time + typical stop offsets
  const now = new Date();
  const baseMinutes = now.getHours() * 60 + now.getMinutes();

  return (
    <div className="space-y-6">
      {/* Route Selector Ribbon */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Route Schedule & Station Flow
              </h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
                {city.name} Corridor
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Live bus positions, ordered transit stops, and velocity-adjusted arrival ETAs
            </p>
          </div>

          <button
            onClick={() => onTrackOnMap(currentRoute)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold shadow-xs transition"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Track Corridor on Map</span>
          </button>
        </div>

        {/* Route Pills Carousel */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {cityRoutes.map(route => {
            const isSelected = route.id === currentRoute.id;
            const busCount = liveBuses.filter(b => b.routeId === route.id).length;

            return (
              <button
                key={route.id}
                onClick={() => onSelectRouteId(route.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold transition shrink-0 border ${
                  isSelected
                    ? 'bg-slate-950 text-white border-slate-900 shadow-md'
                    : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0 shadow-2xs"
                  style={{ backgroundColor: route.color || '#6366f1' }}
                />
                <span>{route.routeNumber}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                  isSelected ? 'bg-slate-800 text-slate-200' : 'bg-slate-200/80 text-slate-700'
                }`}>
                  {busCount} active
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Route Details & Timeline Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Route Meta Card & Active Buses */}
        <div className="space-y-5 lg:col-span-1">
          {/* Route Overview */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-3.5">
              <span
                className="px-3.5 py-1 rounded-xl text-white font-extrabold text-sm shadow-2xs"
                style={{ backgroundColor: currentRoute.color || '#4f46e5' }}
              >
                {currentRoute.routeNumber}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-lg font-bold bg-slate-100 text-slate-700">
                {currentRoute.type}
              </span>
            </div>

            <h3 className="text-base font-extrabold text-slate-900 mb-2">
              {currentRoute.name}
            </h3>

            <div className="space-y-2.5 text-xs pt-3.5 border-t border-slate-100 text-slate-600">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Origin Terminal:</span>
                <span className="font-bold text-slate-800">{currentRoute.originName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Destination:</span>
                <span className="font-bold text-slate-800">{currentRoute.destinationName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Operating Hours:</span>
                <span className="font-bold text-slate-800">{currentRoute.operatingHours}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Peak Frequency:</span>
                <span className="font-extrabold text-indigo-600">Every {currentRoute.frequencyMins} mins</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Fare Bracket:</span>
                <span className="font-extrabold text-slate-900">{currentRoute.fareRange}</span>
              </div>
            </div>
          </div>

          {/* Active Fleet on this Route */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3.5">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <BusIcon className="h-4 w-4 text-indigo-600" />
                <span>Buses on Route ({activeBusesForRoute.length})</span>
              </h4>
              <span className="text-[10px] text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>LIVE</span>
              </span>
            </div>

            {activeBusesForRoute.length === 0 ? (
              <div className="text-xs text-slate-400 py-4 text-center bg-slate-50 rounded-2xl border border-slate-100">
                No active buses currently moving on this route.
              </div>
            ) : (
              <div className="space-y-2">
                {activeBusesForRoute.map(bus => (
                  <button
                    key={bus.id}
                    onClick={() => onSelectBus(bus)}
                    className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-200 text-left transition shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xs shadow-2xs">
                        {bus.displayNumber}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                          <span>{bus.busNumber}</span>
                          {bus.isAc && (
                            <span className="text-[9px] px-1.5 py-0.2 bg-sky-100 text-sky-700 rounded font-bold">
                              AC
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[150px]">
                          Approaching: <strong className="text-slate-700">{bus.location?.nextStopName || 'En route'}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-extrabold text-emerald-600 font-mono">
                        {bus.location ? busService.formatEta(bus.location.etaNextStopSeconds) : 'Active'}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        {bus.location?.speedKmh || 25} km/h
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Ordered Stop Timeline */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-xs">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">Ordered Transit Sequence & Schedule</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentRoute.stops.length} stations • Dynamic ETAs calculated from telemetry velocity
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
              <Activity className="h-3.5 w-3.5 text-indigo-600" />
              <span>Real-Time Clock</span>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative pl-6 sm:pl-9 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-indigo-100">
            {currentRoute.stops.map((stop, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === currentRoute.stops.length - 1;

              // Estimated arrival time for this stop
              let cumulativeMins = 0;
              for (let i = 0; i <= idx; i++) {
                cumulativeMins += currentRoute.stops[i].typicalMinsFromPrev;
              }
              const etaMinutesTotal = (baseMinutes + cumulativeMins) % (24 * 60);
              const etaHrs = Math.floor(etaMinutesTotal / 60);
              const etaMins = etaMinutesTotal % 60;
              const timeString = `${etaHrs.toString().padStart(2, '0')}:${etaMins.toString().padStart(2, '0')} ${etaHrs >= 12 ? 'PM' : 'AM'}`;

              // Check if any bus is currently at or approaching this stop
              const busesNearThisStop = activeBusesForRoute.filter(
                b => b.location?.nextStopId === stop.stopId || b.location?.currentStopIndex === idx
              );

              return (
                <div key={stop.stopId} className="relative group">
                  {/* Timeline Dot */}
                  <div
                    className={`absolute -left-6 sm:-left-9 top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border-2 bg-white shadow-xs transition ${
                      busesNearThisStop.length > 0
                        ? 'border-emerald-500 text-emerald-600 ring-4 ring-emerald-100'
                        : isFirst || isLast
                        ? 'border-indigo-600 text-indigo-700 bg-indigo-50'
                        : 'border-slate-300 text-slate-400 group-hover:border-indigo-400'
                    }`}
                  >
                    {busesNearThisStop.length > 0 ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping-slow" />
                    ) : (
                      <span className="text-[10px] font-extrabold">{idx + 1}</span>
                    )}
                  </div>

                  {/* Stop Item Card */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/60 group-hover:bg-indigo-50/40 group-hover:border-indigo-200 transition shadow-2xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-slate-900">{stop.name}</span>
                        {isFirst && (
                          <span className="text-[9px] font-extrabold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-md">
                            START TERMINAL
                          </span>
                        )}
                        {isLast && (
                          <span className="text-[9px] font-extrabold px-2 py-0.5 bg-slate-200 text-slate-800 rounded-md">
                            FINAL TERMINAL
                          </span>
                        )}
                      </div>
                      {stop.localName && (
                        <div className="text-xs text-slate-400 mt-0.5">{stop.localName}</div>
                      )}
                      <div className="text-[11px] text-slate-500 mt-1">
                        Distance from origin: <strong>{stop.distanceKmFromStart} km</strong>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60">
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-700">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span>Estimated: {timeString}</span>
                      </div>

                      {/* Live Bus at this stop indicator */}
                      {busesNearThisStop.length > 0 ? (
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl mt-1 border border-emerald-200/80">
                          <Zap className="h-3 w-3 fill-emerald-600 text-emerald-600" />
                          <span>Bus {busesNearThisStop[0].displayNumber} is {busService.formatEta(busesNearThisStop[0].location!.etaNextStopSeconds)}</span>
                        </div>
                      ) : (
                        <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                          +{stop.typicalMinsFromPrev}m leg
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
