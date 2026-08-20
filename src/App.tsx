import React, { useState, useEffect } from 'react';
import { CITIES, ROUTES } from './data/mockTransitData';
import { City, Route, LiveBusData, Stop } from './types';
import { busService } from './services/busService';
import { simulationEngine } from './services/simulationEngine';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { PopularRoutes } from './components/PopularRoutes';
import { LiveMap } from './components/LiveMap';
import { RouteTimetable } from './components/RouteTimetable';
import { AdminPanel } from './components/AdminPanel';
import { NearbyBusesModal } from './components/NearbyBusesModal';
import { ArchitectureModal } from './components/ArchitectureModal';
import { BusDetailsModal } from './components/BusDetailsModal';
import {
  Bus,
  Radio,
  Compass,
  Sliders,
  MapPin,
  Clock,
  ShieldCheck,
  Zap,
  ArrowRight,
  Navigation,
  Sparkles,
  Info,
  Map as MapIcon
} from 'lucide-react';

export default function App() {
  const [currentCity, setCurrentCity] = useState<City>(CITIES[0]); // Indore default
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'routes' | 'admin' | 'arch'>('home');
  const [liveBuses, setLiveBuses] = useState<LiveBusData[]>(busService.getLiveBuses(CITIES[0].id));
  const [selectedBus, setSelectedBus] = useState<LiveBusData | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null);
  const [inspectedBus, setInspectedBus] = useState<LiveBusData | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [focusCoords, setFocusCoords] = useState<{ lat: number; lng: number; title?: string } | null>(null);
  const [isNearbyOpen, setIsNearbyOpen] = useState(false);
  const [isArchOpen, setIsArchOpen] = useState(false);

  // Subscribe to real-time simulation updates
  useEffect(() => {
    const unsub = simulationEngine.subscribe(() => {
      setLiveBuses(busService.getLiveBuses(currentCity.id));
    });
    return unsub;
  }, [currentCity.id]);

  // Request commuter geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          setUserLocation({ lat: currentCity.centerLat + 0.005, lng: currentCity.centerLng + 0.005 });
        },
        { timeout: 4000 }
      );
    }
  }, [currentCity]);

  const handleSelectCity = (city: City) => {
    setCurrentCity(city);
    setSelectedBus(null);
    setSelectedRoute(null);
    setFocusCoords(null);
    setLiveBuses(busService.getLiveBuses(city.id));
  };

  const handleSelectBusFromSearch = (bus: LiveBusData) => {
    setSelectedBus(bus);
    setFocusCoords(null);
    setActiveTab('map');
  };

  const handleSelectRouteFromSearch = (route: Route) => {
    setSelectedRoute(route);
    setActiveTab('routes');
  };

  const handleSelectStopFromSearch = (stop: Stop) => {
    setFocusCoords({ lat: stop.lat, lng: stop.lng, title: stop.name });
    setActiveTab('map');
  };

  const handleTrackRouteOnMap = (route: Route) => {
    setSelectedRoute(route);
    setFocusCoords(null);
    setActiveTab('map');
  };

  const handleOpenTimetable = (route: Route) => {
    setSelectedRoute(route);
    setActiveTab('routes');
  };

  const handleOpenSimulatorForBus = (busId: string) => {
    const b = liveBuses.find(item => item.id === busId) || null;
    setSelectedBus(b);
    setActiveTab('admin');
  };

  const handleTrackStopOnMap = (lat: number, lng: number) => {
    setFocusCoords({ lat, lng, title: 'Bus Stop' });
    setIsNearbyOpen(false);
    setActiveTab('map');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        currentCity={currentCity}
        cities={CITIES}
        onSelectCity={handleSelectCity}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNearby={() => setIsNearbyOpen(true)}
        onOpenArch={() => setIsArchOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* VIEW 1: HOME PAGE */}
        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in">
            {/* Search & Hero Header */}
            <HeroSearch
              city={currentCity}
              onSelectBus={handleSelectBusFromSearch}
              onSelectRoute={handleSelectRouteFromSearch}
              onSelectStop={handleSelectStopFromSearch}
              onOpenNearby={() => setIsNearbyOpen(true)}
            />

            {/* Popular Routes Section */}
            <PopularRoutes
              city={currentCity}
              routes={ROUTES}
              liveBuses={liveBuses}
              onSelectRoute={handleSelectRouteFromSearch}
              onTrackOnMap={handleTrackRouteOnMap}
            />

            {/* Live Map Preview Teaser */}
            <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-indigo-500/20">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
                  <Radio className="h-3.5 w-3.5 text-sky-400" />
                  <span>Interactive Real-Time Fleet Radar</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Track {currentCity.name}&apos;s buses live on an interactive map
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                  Watch buses move smoothly along dedicated routes with heading orientation, live speeds, station dwell times, and accurate arrival countdowns.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                <button
                  onClick={() => setActiveTab('map')}
                  className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-600 active:scale-98 text-white font-bold text-sm shadow-lg shadow-indigo-500/30 transition"
                >
                  <Navigation className="h-4 w-4" />
                  <span>Open Fullscreen Map</span>
                </button>
                <button
                  onClick={() => setActiveTab('admin')}
                  className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-slate-200 font-semibold text-sm backdrop-blur-md border border-white/10 transition"
                >
                  Control Simulator
                </button>
              </div>
            </div>

            {/* Tier-2/3 Commuter Impact Highlight Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Clock className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  Predictable Arrival ETAs
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Eliminates the anxiety of unknown waiting times at stops with countdown meters calculated from live vehicle velocity.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                  <Zap className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  AIS-140 GPS Compliance
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Engineered to ingest telemetry from standard government-mandated vehicle trackers and driver smartphone GPS streams.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  Crowd & Occupancy Indicator
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  See available seats before the bus arrives, enabling women and elderly commuters to choose less crowded buses.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: LIVE MAP */}
        {activeTab === 'map' && (
          <div className="space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <span>Live Bus Tracking Map</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {currentCity.name} Live Radar
                  </span>
                </h2>
                <p className="text-xs text-slate-500">
                  Click on any bus marker to inspect live speed, delay status, next stop, and arrival countdown.
                </p>
              </div>
            </div>

            <LiveMap
              city={currentCity}
              routes={ROUTES}
              liveBuses={liveBuses}
              selectedBusId={selectedBus?.id}
              selectedRouteId={selectedRoute?.id}
              userLocation={userLocation}
              focusCoords={focusCoords}
              onSelectBus={b => setSelectedBus(b)}
              onSelectRoute={r => setSelectedRoute(r)}
              onOpenTimetable={handleOpenTimetable}
              onOpenSimulator={handleOpenSimulatorForBus}
            />
          </div>
        )}

        {/* VIEW 3: ROUTES & TIMETABLES */}
        {activeTab === 'routes' && (
          <div className="animate-in fade-in">
            <RouteTimetable
              city={currentCity}
              routes={ROUTES}
              liveBuses={liveBuses}
              selectedRouteId={selectedRoute?.id}
              onSelectRouteId={id => {
                const r = ROUTES.find(item => item.id === id) || null;
                setSelectedRoute(r);
              }}
              onTrackOnMap={handleTrackRouteOnMap}
              onSelectBus={b => {
                setSelectedBus(b);
                setActiveTab('map');
              }}
            />
          </div>
        )}

        {/* VIEW 4: ADMIN / SIMULATOR LAB */}
        {activeTab === 'admin' && (
          <div className="animate-in fade-in">
            <AdminPanel
              city={currentCity}
              liveBuses={liveBuses}
              selectedBusId={selectedBus?.id}
              onSelectBusId={id => {
                const b = liveBuses.find(item => item.id === id) || null;
                setSelectedBus(b);
              }}
              onTrackOnMap={b => {
                setSelectedBus(b);
                setActiveTab('map');
              }}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200/80 bg-white py-6 px-4 text-xs text-slate-500 pb-20 md:pb-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              B
            </div>
            <span className="font-bold text-slate-800">BusTrack India</span>
            <span>•</span>
            <span>Tier-2 & Tier-3 City Commuter Transit Solution</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsArchOpen(true)}
              className="text-indigo-600 hover:underline font-semibold"
            >
              Firestore & AIS-140 Architecture
            </button>
            <span>•</span>
            <span className="text-slate-400">Simulated Live GPS Demo</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-2xl px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
            activeTab === 'home' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="p-0.5">
            <Bus className="h-4 w-4" />
          </div>
          <span className="text-[10px] mt-0.5">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
            activeTab === 'map' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="p-0.5 relative">
            <MapIcon className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <span className="text-[10px] mt-0.5">Live Map</span>
        </button>

        <button
          onClick={() => setActiveTab('routes')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
            activeTab === 'routes' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="p-0.5">
            <Navigation className="h-4 w-4" />
          </div>
          <span className="text-[10px] mt-0.5">Timetables</span>
        </button>

        <button
          onClick={() => setIsNearbyOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-slate-500 hover:text-slate-800 transition"
        >
          <div className="p-0.5">
            <Zap className="h-4 w-4 text-amber-500" />
          </div>
          <span className="text-[10px] mt-0.5">Nearby</span>
        </button>

        <button
          onClick={() => setActiveTab('admin')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition ${
            activeTab === 'admin' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="p-0.5">
            <Radio className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="text-[10px] mt-0.5">Simulator</span>
        </button>
      </div>

      {/* Modals */}
      {isNearbyOpen && (
        <NearbyBusesModal
          city={currentCity}
          onClose={() => setIsNearbyOpen(false)}
          onSelectBus={b => {
            setSelectedBus(b);
            setActiveTab('map');
          }}
          onTrackStopOnMap={handleTrackStopOnMap}
        />
      )}

      {isArchOpen && (
        <ArchitectureModal onClose={() => setIsArchOpen(false)} />
      )}

      {inspectedBus && (
        <BusDetailsModal
          bus={inspectedBus}
          onClose={() => setInspectedBus(null)}
          onTrackOnMap={b => {
            setSelectedBus(b);
            setActiveTab('map');
          }}
          onOpenTimetable={handleOpenTimetable}
        />
      )}
    </div>
  );
}
