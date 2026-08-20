import React, { useState } from 'react';
import { Search, MapPin, Bus, Navigation, ArrowRight, Zap, ShieldCheck, Sparkles, X, Clock, Users, Flame, Radio } from 'lucide-react';
import { City, Route, LiveBusData, Stop } from '../types';
import { busService } from '../services/busService';

interface HeroSearchProps {
  city: City;
  onSelectBus: (bus: LiveBusData) => void;
  onSelectRoute: (route: Route) => void;
  onSelectStop: (stop: Stop) => void;
  onOpenNearby: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  city,
  onSelectBus,
  onSelectRoute,
  onSelectStop,
  onOpenNearby
}) => {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'brts' | 'ac' | 'low_crowd'>('all');

  const searchResults = busService.searchBusesAndRoutes({
    query,
    routeType: activeFilter === 'brts' ? 'BRTS' : 'all',
    onlyAc: activeFilter === 'ac',
    onlyLowCrowd: activeFilter === 'low_crowd',
    cityId: city.id
  });

  const filterChips = [
    { id: 'all', label: 'All Transit' },
    { id: 'brts', label: 'BRTS Corridor' },
    { id: 'ac', label: 'Electric / AC' },
    { id: 'low_crowd', label: 'Seats Available' }
  ];

  // Quick pick stops for the current city
  const quickPickStops = city.id === 'indore'
    ? ['Rajwada', 'Palasia', 'Geeta Bhawan', 'Bhanwarkuan', 'Airport']
    : city.id === 'bhopal'
    ? ['New Market', 'MP Nagar', 'AIIMS', 'Bairagarh']
    : city.id === 'jaipur'
    ? ['Sindhi Camp', 'Ajmeri Gate', 'Mansarovar', 'Malviya Nagar']
    : ['Charbagh', 'Hazratganj', 'Alambagh', 'Gomti Nagar'];

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-8 pb-10 px-5 sm:px-8 rounded-3xl shadow-2xl border border-slate-800/80">
      {/* Background ambient glow */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* City tag & Live metrics */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-indigo-200 shadow-2xs">
            <MapPin className="h-3.5 w-3.5 text-sky-400" />
            <span className="font-bold text-white">{city.name}, {city.state}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300 font-medium">{city.transportAuthority}</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold font-mono">{city.totalBuses} Active Buses</span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
              <span className="font-semibold">{city.onTimeRate}% On-Time Index</span>
            </div>
          </div>
        </div>

        {/* Hero Title */}
        <div className="mb-6 text-center sm:text-left">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2.5">
            Never wait blindly at a bus stop again.
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
            Real-time AIS-140 GPS tracking, precision arrival countdowns, and passenger crowding indicators for {city.name}&apos;s municipal buses.
          </p>
        </div>

        {/* Search Box Card */}
        <div className="bg-white rounded-2xl p-2.5 sm:p-3.5 shadow-2xl text-slate-800 mb-3 border border-slate-100/90">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            {/* Input */}
            <div className="relative flex-1 flex items-center">
              <Search className="absolute left-3.5 h-5 w-5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={`Search bus (101-A, BRTS-1), route or stop (${quickPickStops.slice(0, 2).join(', ')})...`}
                className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50/80 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition"
                  title="Clear query"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Nearby GPS action */}
            <button
              onClick={onOpenNearby}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-600/25 transition shrink-0"
            >
              <Zap className="h-4 w-4 fill-white" />
              <span>Find Buses Near Me</span>
            </button>
          </div>

          {/* Filter Chips & Quick Hot Picks */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto pt-3 border-t border-slate-100 mt-2.5 px-1 text-xs">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider mr-1">Filter:</span>
              {filterChips.map(chip => (
                <button
                  key={chip.id}
                  onClick={() => setActiveFilter(chip.id as any)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition shrink-0 ${
                    activeFilter === chip.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Quick Station Chips */}
            <div className="hidden lg:flex items-center gap-1.5 shrink-0 text-[11px]">
              <span className="text-slate-400 flex items-center gap-1 font-semibold">
                <Flame className="h-3 w-3 text-amber-500" />
                <span>Popular:</span>
              </span>
              {quickPickStops.map(stopName => (
                <button
                  key={stopName}
                  onClick={() => setQuery(stopName)}
                  className="px-2 py-0.5 rounded-md bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 font-semibold border border-slate-200/60 transition"
                >
                  {stopName}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Search Quick Results Dropdown/Grid */}
        {query.trim().length > 0 && (
          <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 text-slate-900 shadow-2xl border border-white/40 animate-in fade-in zoom-in-95 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              <span>Matching Transit for &quot;{query}&quot;</span>
              <span className="font-mono text-indigo-600 font-bold">
                {searchResults.matchedBuses.length + searchResults.matchedRoutes.length + searchResults.matchedStops.length} Results
              </span>
            </div>

            {/* Empty state */}
            {searchResults.matchedBuses.length === 0 && searchResults.matchedRoutes.length === 0 && searchResults.matchedStops.length === 0 && (
              <div className="text-center py-6 text-slate-500">
                <Bus className="h-8 w-8 mx-auto text-slate-300 mb-2" />
                <p className="font-bold text-slate-700 text-sm">No buses or routes matched</p>
                <p className="text-xs text-slate-400 mt-1">Try searching for &quot;101&quot;, &quot;BRTS&quot;, or &quot;{quickPickStops[0]}&quot;</p>
              </div>
            )}

            {/* Buses List */}
            {searchResults.matchedBuses.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-extrabold text-indigo-700 flex items-center gap-1.5 mb-2">
                  <Bus className="h-3.5 w-3.5" />
                  <span>Active Buses ({searchResults.matchedBuses.length})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.matchedBuses.map(bus => (
                    <button
                      key={bus.id}
                      onClick={() => onSelectBus(bus)}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-indigo-50/70 hover:border-indigo-300 text-left transition group shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xs shadow-2xs">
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
                          <div className="text-[11px] text-slate-500 truncate max-w-[180px]">
                            Next: <strong className="text-slate-700">{bus.location?.nextStopName || 'En route'}</strong>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-extrabold text-emerald-600">
                          {bus.location ? busService.formatEta(bus.location.etaNextStopSeconds) : 'En route'}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {bus.location?.speedKmh || 0} km/h
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Routes List */}
            {searchResults.matchedRoutes.length > 0 && (
              <div className="mb-4">
                <div className="text-xs font-extrabold text-sky-700 flex items-center gap-1.5 mb-2">
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Routes & Corridors ({searchResults.matchedRoutes.length})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.matchedRoutes.map(route => (
                    <button
                      key={route.id}
                      onClick={() => onSelectRoute(route)}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/70 hover:border-sky-300 text-left transition group shadow-2xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-lg text-white font-extrabold text-xs shadow-2xs"
                            style={{ backgroundColor: route.color || '#0284c7' }}
                          >
                            {route.routeNumber}
                          </span>
                          <span className="font-bold text-xs text-slate-800">{route.name.split('(')[0]}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {route.originName} ⇄ {route.destinationName}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-xs text-indigo-600 font-bold shrink-0 ml-2">
                        <span>Timetable</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stops List */}
            {searchResults.matchedStops.length > 0 && (
              <div>
                <div className="text-xs font-extrabold text-indigo-700 flex items-center gap-1.5 mb-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Bus Stops & Stations ({searchResults.matchedStops.length})</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.matchedStops.map(stop => (
                    <button
                      key={stop.id}
                      onClick={() => onSelectStop(stop)}
                      className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-indigo-50/70 hover:border-indigo-300 text-left transition shadow-2xs"
                    >
                      <div>
                        <div className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                          <span>{stop.name}</span>
                          <span className="text-[10px] px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded font-medium">
                            {stop.zone}
                          </span>
                        </div>
                        {stop.localName && (
                          <div className="text-[11px] text-slate-500">{stop.localName}</div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-xs text-indigo-600 font-bold shrink-0 ml-2">
                        <span>Pin on Map</span>
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
