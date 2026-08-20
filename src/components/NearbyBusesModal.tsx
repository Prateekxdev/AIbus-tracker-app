import React, { useState, useEffect } from 'react';
import { City, LiveBusData, Stop } from '../types';
import { busService } from '../services/busService';
import {
  Zap,
  MapPin,
  X,
  Bus as BusIcon,
  Navigation,
  Clock,
  Compass,
  AlertCircle,
  Locate
} from 'lucide-react';

interface NearbyBusesModalProps {
  city: City;
  onClose: () => void;
  onSelectBus: (bus: LiveBusData) => void;
  onTrackStopOnMap: (lat: number, lng: number) => void;
}

export const NearbyBusesModal: React.FC<NearbyBusesModalProps> = ({
  city,
  onClose,
  onSelectBus,
  onTrackStopOnMap
}) => {
  const [coords, setCoords] = useState<{ lat: number; lng: number }>({
    lat: city.centerLat,
    lng: city.centerLng
  });
  const [isLocating, setIsLocating] = useState(false);
  const [locationSource, setLocationSource] = useState<'gps' | 'city_center'>('city_center');

  // Trigger geolocation on mount
  useEffect(() => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        pos => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocationSource('gps');
          setIsLocating(false);
        },
        () => {
          // Fallback to city center
          setCoords({ lat: city.centerLat, lng: city.centerLng });
          setLocationSource('city_center');
          setIsLocating(false);
        },
        { timeout: 5000 }
      );
    }
  }, [city]);

  const nearbyData = busService.findNearbyBuses(coords.lat, coords.lng, 4);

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
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Zap className="h-5 w-5 text-sky-400 fill-sky-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg">Nearby Transit & Approaching Buses</h3>
              <div className="flex items-center gap-2 text-xs text-slate-300 mt-0.5">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-sky-400" />
                  {locationSource === 'gps' ? 'Your Live GPS Location' : `${city.name} City Center`}
                </span>
                <span>•</span>
                <span>{nearbyData.nearbyStops.length} stops nearby</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
          {isLocating && (
            <div className="p-3.5 bg-sky-50 text-sky-900 rounded-2xl text-xs font-semibold flex items-center gap-2.5 border border-sky-200">
              <Locate className="h-4 w-4 animate-spin text-sky-600" />
              <span>Detecting your live coordinates...</span>
            </div>
          )}

          {/* Stops List */}
          {nearbyData.nearbyStops.length === 0 ? (
            <div className="py-10 text-center text-slate-500">
              <AlertCircle className="h-10 w-10 mx-auto text-slate-300 mb-2" />
              <p className="font-bold text-slate-700 text-sm">No stops found within 4 km</p>
              <p className="text-xs text-slate-400 mt-1">Try switching to another city in the top selector.</p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {nearbyData.nearbyStops.map(({ stop, distanceMeters, approachingBuses }) => (
                <div
                  key={stop.id}
                  className="p-4 sm:p-5 rounded-3xl border border-slate-200/90 bg-white hover:border-indigo-300 shadow-2xs transition"
                >
                  {/* Stop title */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm sm:text-base text-slate-900">{stop.name}</span>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full font-bold bg-slate-100 text-slate-700">
                          {distanceMeters > 1000 ? `${(distanceMeters / 1000).toFixed(1)} km` : `${distanceMeters} m`} away
                        </span>
                      </div>
                      {stop.localName && (
                        <div className="text-xs text-slate-400 mt-0.5">{stop.localName}</div>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        onTrackStopOnMap(stop.lat, stop.lng);
                        onClose();
                      }}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl transition"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>View on Map</span>
                    </button>
                  </div>

                  {/* Approaching buses */}
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2.5">
                      Approaching Buses
                    </div>

                    {approachingBuses.length === 0 ? (
                      <div className="text-xs text-slate-400 italic bg-slate-50 p-2.5 rounded-xl">
                        No buses currently within arrival threshold (check route timetables).
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {approachingBuses.map(bus => (
                          <button
                            key={bus.id}
                            onClick={() => {
                              onSelectBus(bus);
                              onClose();
                            }}
                            className="flex items-center justify-between p-3 rounded-2xl bg-slate-50/70 hover:bg-indigo-50/70 border border-slate-100 hover:border-indigo-200 text-left transition"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="h-8 w-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-[11px] shadow-2xs">
                                {bus.displayNumber}
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-800">{bus.busNumber}</div>
                                <div className="text-[10px] text-slate-500 truncate max-w-[130px]">
                                  {bus.route?.name.split('(')[0]}
                                </div>
                              </div>
                            </div>

                            <div className="text-right">
                              <div className="text-xs font-extrabold text-emerald-600 font-mono">
                                {bus.location ? busService.formatEta(bus.location.etaNextStopSeconds) : 'En route'}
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
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
