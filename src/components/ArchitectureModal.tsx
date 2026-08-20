import React from 'react';
import { X, Database, Cpu, Radio, Shield, MapPin, CheckCircle2, ArrowRight, Layers, FileCode } from 'lucide-react';

interface ArchitectureModalProps {
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ onClose }) => {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-950 text-white">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base sm:text-lg">BusTrack Architecture & IoT Spec</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500 text-white">
                HACKATHON SPECS
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Transforming public bus commuting in Tier-2 and Tier-3 Indian cities
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-850 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* Problem Statement */}
          <div className="p-4 sm:p-5 rounded-3xl bg-indigo-50/80 border border-indigo-100">
            <h4 className="font-bold text-slate-900 text-sm mb-1.5 flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-indigo-600" />
              <span>The Problem in Tier-2 & Tier-3 Indian Cities</span>
            </h4>
            <p className="text-slate-600 text-xs">
              Unlike metropolitan cities (Delhi, Mumbai, Bengaluru) that have dedicated transit apps or integrated metro networks, Tier-2/3 cities (Indore, Bhopal, Jaipur, Coimbatore, Lucknow, Hubli, etc.) suffer from:
            </p>
            <ul className="list-disc list-inside mt-2.5 space-y-1 text-xs text-slate-700 font-medium">
              <li><strong>Zero real-time arrival visibility:</strong> Commuters wait 20–45 minutes with no arrival ETA.</li>
              <li><strong>Informal schedules:</strong> Paper timetables are outdated due to traffic bottlenecks and peak crowding.</li>
              <li><strong>Lack of smart displays:</strong> 85% of non-BRTS bus stops lack digital arrival screens.</li>
            </ul>
          </div>

          {/* Cloud & Hardware Ingestion Architecture */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-sky-600" />
              <span>Real-World IoT Pipeline (AIS-140 GPS Standard)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-center text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-extrabold text-slate-900">1. Vehicle GPS</div>
                <div className="text-[11px] text-slate-500 mt-1">AIS-140 Tracker / Driver Android App</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-extrabold text-slate-900">2. Cellular Gateway</div>
                <div className="text-[11px] text-slate-500 mt-1">4G LTE / MQTT Broker Webhook</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-extrabold text-slate-900">3. Firebase Firestore</div>
                <div className="text-[11px] text-slate-500 mt-1">Collections: bus_locations & buses</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-extrabold text-slate-900">4. Commuter App</div>
                <div className="text-[11px] text-slate-500 mt-1">Real-time Reactive ETA & Map Sync</div>
              </div>
            </div>
          </div>

          {/* Firestore Database Schema */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-1.5">
              <Database className="h-4 w-4 text-emerald-600" />
              <span>Firebase Firestore Data Architecture</span>
            </h4>

            <div className="space-y-2.5 font-mono text-[11px]">
              <div className="p-3.5 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800">
                <div className="text-amber-400 font-bold">/buses/{'{busId}'}</div>
                <div className="text-slate-400 mt-0.5">busNumber, displayNumber, routeId, cityId, vehicleType, status, delayMinutes, currentOccupancy, occupancyPercent</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800">
                <div className="text-sky-400 font-bold">/bus_locations/{'{busId}'}</div>
                <div className="text-slate-400 mt-0.5">lat, lng, bearing, speedKmh, timestamp, nextStopId, nextStopName, etaNextStopSeconds, stopsRemaining, simulated</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800">
                <div className="text-emerald-400 font-bold">/routes/{'{routeId}'}</div>
                <div className="text-slate-400 mt-0.5">routeNumber, name, type, originStopId, destinationStopId, frequencyMins, stops[], pathCoordinates[]</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 text-slate-200 border border-slate-800">
                <div className="text-indigo-400 font-bold">/stops/{'{stopId}'}</div>
                <div className="text-slate-400 mt-0.5">name, localName, lat, lng, zone, amenities[]</div>
              </div>
            </div>
          </div>

          {/* Pluggable Real-World APIs */}
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">
              Designed for Hardware Transition
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              The application engine cleanly decouples the simulated GPS source from the UI layers. To go live in production with a municipal transport authority (e.g. AICTSL or BCLL), simply point the Firestore listener to the live webhook ingesting data from the city&apos;s AIS-140 GPS gateway.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-slate-950 hover:bg-slate-850 text-white text-xs font-bold transition shadow-xs"
          >
            Got it, Back to App
          </button>
        </div>
      </div>
    </div>
  );
};
