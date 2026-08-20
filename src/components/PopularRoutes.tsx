import React from 'react';
import { Route, LiveBusData, City } from '../types';
import { busService } from '../services/busService';
import { Navigation, Clock, Zap, ArrowRight, Shield, Bus as BusIcon, Users, IndianRupee, Layers } from 'lucide-react';

interface PopularRoutesProps {
  city: City;
  routes: Route[];
  liveBuses: LiveBusData[];
  onSelectRoute: (route: Route) => void;
  onTrackOnMap: (route: Route) => void;
}

export const PopularRoutes: React.FC<PopularRoutesProps> = ({
  city,
  routes,
  liveBuses,
  onSelectRoute,
  onTrackOnMap
}) => {
  const cityRoutes = routes.filter(r => r.cityId === city.id);

  return (
    <section className="mt-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              High-Frequency Corridors
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-bold bg-indigo-50 text-indigo-700 rounded-full border border-indigo-200/80">
              {city.name} Transit Network
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dedicated BRTS routes and electric trunk corridors with real-time GPS telemetry
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cityRoutes.map(route => {
          const activeBusesForRoute = liveBuses.filter(b => b.routeId === route.id);
          const nearestBus = activeBusesForRoute.sort((a, b) => 
            (a.location?.etaNextStopSeconds || 999) - (b.location?.etaNextStopSeconds || 999)
          )[0];

          return (
            <div
              key={route.id}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-indigo-400/80 shadow-xs hover:shadow-xl transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-3 py-1 rounded-xl font-extrabold text-xs text-white shadow-2xs tracking-wide"
                      style={{ backgroundColor: route.color || '#4f46e5' }}
                    >
                      {route.routeNumber}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-lg font-bold bg-slate-100 text-slate-700">
                      {route.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/80">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="font-mono">{activeBusesForRoute.length} Live</span>
                  </div>
                </div>

                {/* Route Name */}
                <h3 className="font-extrabold text-base text-slate-900 mb-1.5 group-hover:text-indigo-600 transition">
                  {route.name}
                </h3>

                {/* Origin / Destination Line */}
                <div className="text-xs text-slate-600 mb-4 flex items-center gap-2 bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-bold text-slate-800 truncate">{route.originName}</span>
                  <span className="text-slate-400 shrink-0">───</span>
                  <div className="h-2 w-2 rounded-full bg-indigo-600 shrink-0" />
                  <span className="font-bold text-slate-800 truncate">{route.destinationName}</span>
                </div>

                {/* Route Specs grid */}
                <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-2xl mb-4 text-[11px] border border-slate-100/90">
                  <div>
                    <div className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Interval</div>
                    <div className="font-extrabold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Clock className="h-3 w-3 text-indigo-600" />
                      <span>{route.frequencyMins}m</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Stations</div>
                    <div className="font-extrabold text-slate-800 mt-0.5">
                      {route.stops.length} stops
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-medium text-[10px] uppercase tracking-wider">Fares</div>
                    <div className="font-extrabold text-slate-800 mt-0.5 truncate">
                      {route.fareRange}
                    </div>
                  </div>
                </div>

                {/* Next Live Bus ETA preview */}
                {nearestBus && nearestBus.location ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-indigo-50/90 to-sky-50/90 border border-indigo-100 text-xs mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded-lg bg-indigo-600 text-white font-bold text-[10px]">
                        {nearestBus.displayNumber}
                      </div>
                      <span className="text-slate-700 font-medium">{nearestBus.busNumber}</span>
                    </div>
                    <div className="flex items-center gap-1 text-indigo-700 font-extrabold">
                      <Zap className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                      <span>ETA {busService.formatEta(nearestBus.location.etaNextStopSeconds)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-2 rounded-xl bg-slate-50 text-center text-xs text-slate-400 mb-4 border border-slate-100">
                    No active buses currently in transit
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => onTrackOnMap(route)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs font-bold shadow-xs transition"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Track Live Map</span>
                </button>
                <button
                  onClick={() => onSelectRoute(route)}
                  className="py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                  title="View Stop Timetable"
                >
                  Schedule
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
