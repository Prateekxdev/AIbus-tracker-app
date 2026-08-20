import React, { useState, useEffect } from 'react';
import { Bus, MapPin, Radio, Compass, Sliders, Info, Menu, X, Play, Pause, Zap, CheckCircle2, ChevronDown, Activity, Sparkles } from 'lucide-react';
import { City } from '../types';
import { simulationEngine } from '../services/simulationEngine';

interface NavbarProps {
  currentCity: City;
  cities: City[];
  onSelectCity: (city: City) => void;
  activeTab: 'home' | 'map' | 'routes' | 'admin' | 'arch';
  setActiveTab: (tab: 'home' | 'map' | 'routes' | 'admin' | 'arch') => void;
  onOpenNearby: () => void;
  onOpenArch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCity,
  cities,
  onSelectCity,
  activeTab,
  setActiveTab,
  onOpenNearby,
  onOpenArch
}) => {
  const [isSimulating, setIsSimulating] = useState(simulationEngine.isSimulating());
  const [speedMultiplier, setSpeedMultiplier] = useState(simulationEngine.getSpeedMultiplier());
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastUpdatedSec, setLastUpdatedSec] = useState(0);

  useEffect(() => {
    const unsub = simulationEngine.subscribe(() => {
      setIsSimulating(simulationEngine.isSimulating());
      setSpeedMultiplier(simulationEngine.getSpeedMultiplier());
      setLastUpdatedSec(0);
    });

    const timer = setInterval(() => {
      setLastUpdatedSec(s => s + 1);
    }, 1000);

    return () => {
      unsub();
      clearInterval(timer);
    };
  }, []);

  const handleToggleSimulation = () => {
    simulationEngine.toggleSimulation();
    setIsSimulating(simulationEngine.isSimulating());
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top tier telemetry status bar */}
      <div className="bg-slate-950 text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              AIS-140 Live Stream
            </span>
            <span className="hidden sm:inline text-slate-400 font-medium text-[11px]">
              Next-Gen Public Transit Intelligence for Tier-2 & Tier-3 Hubs
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <div className="flex items-center gap-2 bg-slate-900 px-2.5 py-0.5 rounded-full border border-slate-800">
              <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                <Activity className="h-3 w-3 text-indigo-400" />
                {isSimulating ? `Simulator Engine (${speedMultiplier}x)` : 'Engine Paused'}
              </span>
              <button
                onClick={handleToggleSimulation}
                className="hover:text-white p-0.5 rounded hover:bg-slate-800 transition"
                title={isSimulating ? 'Pause Movement' : 'Resume Movement'}
              >
                {isSimulating ? <Pause className="h-3 w-3 text-amber-400" /> : <Play className="h-3 w-3 text-emerald-400" />}
              </button>
            </div>

            <span className="hidden md:inline text-slate-400 font-mono text-[10px]">
              TICK: {lastUpdatedSec === 0 ? 'SYNCED' : `+${lastUpdatedSec}s`}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 text-left group"
            >
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-sky-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-all">
                <Bus className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-indigo-600 transition">
                    BusTrack
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider uppercase bg-indigo-50 text-indigo-700 rounded-md border border-indigo-200/80">
                    INDIA
                  </span>
                </div>
                <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                  Smart Transit & Telemetry Engine
                </p>
              </div>
            </button>

            {/* City Selector Pill */}
            <div className="relative ml-2 sm:ml-4">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition shadow-2xs"
              >
                <div className="h-2 w-2 rounded-full bg-indigo-600" />
                <span className="tracking-tight font-bold">{currentCity.name}</span>
                <span className="text-[10px] text-slate-400 hidden sm:inline">({currentCity.state})</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCityDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsCityDropdownOpen(false)}
                  />
                  <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white shadow-2xl border border-slate-200/90 p-2 z-50 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between border-b border-slate-100">
                      <span>Select Transit Hub</span>
                      <span>{cities.length} Cities</span>
                    </div>
                    <div className="space-y-1 mt-1.5">
                      {cities.map(c => (
                        <button
                          key={c.id}
                          onClick={() => {
                            onSelectCity(c);
                            setIsCityDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs text-left transition ${
                            c.id === currentCity.id
                              ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-100'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <div>
                            <div className="font-bold flex items-center gap-1.5">
                              <span>{c.name}</span>
                              <span className="text-[10px] text-slate-400 font-normal">({c.state})</span>
                            </div>
                            <div className="text-[10px] text-slate-400 truncate max-w-[180px]">{c.transportAuthority}</div>
                          </div>
                          {c.id === currentCity.id ? (
                            <CheckCircle2 className="h-4 w-4 text-indigo-600 shrink-0" />
                          ) : (
                            <span className="text-[10px] text-slate-400 font-medium">{c.totalBuses} buses</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'home'
                  ? 'bg-indigo-50 text-indigo-700 font-extrabold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              Explore & Search
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'map'
                  ? 'bg-indigo-50 text-indigo-700 font-extrabold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Radio className="h-3.5 w-3.5 text-indigo-600" />
              <span>Live Map</span>
            </button>

            <button
              onClick={() => setActiveTab('routes')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'routes'
                  ? 'bg-indigo-50 text-indigo-700 font-extrabold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-slate-500" />
              <span>Timetables & Stops</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'admin'
                  ? 'bg-amber-50 text-amber-900 font-extrabold border border-amber-200/80 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Sliders className="h-3.5 w-3.5 text-amber-600" />
              <span>IoT Simulator</span>
            </button>
          </nav>

          {/* Right Action buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenNearby}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 hover:from-sky-100 hover:to-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200/60 shadow-2xs transition"
            >
              <Zap className="h-3.5 w-3.5 text-indigo-600 fill-indigo-600" />
              <span>Buses Near Me</span>
            </button>

            <button
              onClick={onOpenArch}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-semibold transition"
              title="Hackathon Architecture & Schema"
            >
              <Info className="h-4 w-4 text-slate-500" />
              <span className="hidden lg:inline">Architecture</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-5 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          <button
            onClick={() => {
              setActiveTab('home');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold ${
              activeTab === 'home' ? 'bg-indigo-50 text-indigo-700 font-extrabold' : 'text-slate-700'
            }`}
          >
            <Bus className="h-4 w-4" />
            Explore & Search
          </button>

          <button
            onClick={() => {
              setActiveTab('map');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold ${
              activeTab === 'map' ? 'bg-indigo-50 text-indigo-700 font-extrabold' : 'text-slate-700'
            }`}
          >
            <Radio className="h-4 w-4 text-indigo-600" />
            Live Tracking Map
          </button>

          <button
            onClick={() => {
              setActiveTab('routes');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold ${
              activeTab === 'routes' ? 'bg-indigo-50 text-indigo-700 font-extrabold' : 'text-slate-700'
            }`}
          >
            <Compass className="h-4 w-4 text-slate-500" />
            Routes & Timetable
          </button>

          <button
            onClick={() => {
              setActiveTab('admin');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold ${
              activeTab === 'admin' ? 'bg-amber-50 text-amber-900 font-extrabold' : 'text-slate-700'
            }`}
          >
            <Sliders className="h-4 w-4 text-amber-600" />
            Simulator & Admin Control
          </button>

          <div className="pt-3 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                onOpenNearby();
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200/80"
            >
              <Zap className="h-3.5 w-3.5 text-indigo-600" />
              Buses Near Me
            </button>
            <button
              onClick={() => {
                onOpenArch();
                setIsMobileMenuOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
            >
              <Info className="h-3.5 w-3.5" />
              Architecture
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
