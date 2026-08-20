import React from 'react';
import { LiveBusData, Route } from '../types';
import { busService } from '../services/busService';
import {
  X,
  Bus as BusIcon,
  Navigation,
  Clock,
  Gauge,
  Users,
  ShieldCheck,
  AlertTriangle,
  Phone,
  ArrowRight,
  Zap,
  MapPin
} from 'lucide-react';

interface BusDetailsModalProps {
  bus: LiveBusData;
  onClose: () => void;
  onTrackOnMap: (bus: LiveBusData) => void;
  onOpenTimetable: (route: Route) => void;
}

export const BusDetailsModal: React.FC<BusDetailsModalProps> = ({
  bus,
  onClose,
  onTrackOnMap,
  onOpenTimetable
}) => {
  const location = bus.location;
  const route = bus.route;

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
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-start justify-between bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-indigo-600 flex items-center justify-center font-extrabold text-base shadow-md shadow-indigo-600/30">
              {bus.displayNumber}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base sm:text-lg">{bus.busNumber}</h3>
                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-extrabold ${
                  bus.status === 'delayed'
                    ? 'bg-amber-400 text-amber-950'
                    : bus.status === 'boarding'
                    ? 'bg-sky-400 text-sky-950'
                    : 'bg-emerald-400 text-emerald-950'
                }`}>
                  {bus.status === 'delayed'
                    ? `Delayed +${bus.delayMinutes}m`
                    : bus.status === 'boarding'
                    ? 'Boarding Passengers'
                    : 'On-Time'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5 font-medium">
                {bus.vehicleType} • {route?.name.split('(')[0] || 'City Transit'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {/* Live Next Stop ETA Card */}
          {location && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-50 via-sky-50 to-indigo-50 border border-indigo-100 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span className="text-[10px] uppercase tracking-wider">APPROACHING STOP</span>
                <span className="text-indigo-600 font-extrabold flex items-center gap-1 font-mono text-[11px]">
                  <Zap className="h-3 w-3 fill-indigo-600" />
                  Live GPS
                </span>
              </div>
              <div className="text-base sm:text-lg font-extrabold text-slate-900 mb-2">
                {location.nextStopName}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-indigo-100/80 text-center">
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">ETA</div>
                  <div className="text-sm sm:text-base font-extrabold text-emerald-600 font-mono mt-0.5">
                    {busService.formatEta(location.etaNextStopSeconds)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Distance</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800 font-mono mt-0.5">
                    {location.distanceToNextStopMeters > 1000
                      ? `${(location.distanceToNextStopMeters / 1000).toFixed(1)} km`
                      : `${location.distanceToNextStopMeters} m`}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase">Stops Left</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-800 font-mono mt-0.5">
                    {location.stopsRemaining} stations
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="text-slate-400 font-semibold flex items-center gap-1.5 mb-1 text-[11px]">
                <Gauge className="h-3.5 w-3.5 text-indigo-600" />
                <span>Current Speed</span>
              </div>
              <div className="text-base font-extrabold text-slate-800 font-mono">
                {location?.speedKmh || 28} <span className="text-xs text-slate-400 font-normal">km/h</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="text-slate-400 font-semibold flex items-center gap-1.5 mb-1 text-[11px]">
                <Users className="h-3.5 w-3.5 text-sky-600" />
                <span>Passenger Crowd</span>
              </div>
              <div className="text-xs font-bold text-slate-800 mt-1">
                {bus.currentOccupancy} ({bus.occupancyPercent}%)
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1.5 overflow-hidden">
                <div
                  className={`h-1.5 rounded-full ${
                    bus.occupancyPercent > 80 ? 'bg-rose-500' : bus.occupancyPercent > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${bus.occupancyPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Details list */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400 font-medium">Route Corridor:</span>
              <span className="font-bold text-slate-800">{route?.name}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400 font-medium">Assigned Driver:</span>
              <span className="font-semibold text-slate-800">{bus.driverName}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400 font-medium">Driver Contact:</span>
              <span className="font-mono text-slate-700">{bus.driverContact}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span className="text-slate-400 font-medium">Base Fare:</span>
              <span className="font-extrabold text-slate-900">₹{bus.baseFare} onwards</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center gap-2">
          <button
            onClick={() => {
              onTrackOnMap(bus);
              onClose();
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs shadow-xs transition"
          >
            <Navigation className="h-4 w-4" />
            <span>Track on Live Map</span>
          </button>

          {route && (
            <button
              onClick={() => {
                onOpenTimetable(route);
                onClose();
              }}
              className="py-3 px-4 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs transition"
            >
              Route Stops
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
