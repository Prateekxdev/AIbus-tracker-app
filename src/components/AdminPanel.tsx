import React, { useState, useEffect } from 'react';
import { City, LiveBusData, Route } from '../types';
import { simulationEngine } from '../services/simulationEngine';
import {
  Sliders,
  Play,
  Pause,
  RotateCcw,
  Gauge,
  Clock,
  Radio,
  Users,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  MapPin,
  Flame,
  Copy,
  Check,
  Shield,
  Activity,
  Terminal,
  Zap
} from 'lucide-react';

interface AdminPanelProps {
  city: City;
  buses: LiveBusData[];
  routes: Route[];
  selectedBusId?: string | null;
  onSelectBusId: (busId: string) => void;
  onTrackOnMap: (bus: LiveBusData) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  city,
  buses,
  routes,
  selectedBusId,
  onSelectBusId,
  onTrackOnMap
}) => {
  const [isSimulating, setIsSimulating] = useState(simulationEngine.isSimulating());
  const [speedMultiplier, setSpeedMultiplier] = useState(simulationEngine.getSpeedMultiplier());
  const [targetSpeed, setTargetSpeed] = useState<number>(30);
  const [customDelay, setCustomDelay] = useState<number>(0);
  const [occupancyPct, setOccupancyPct] = useState<number>(45);
  const [copiedPayload, setCopiedPayload] = useState(false);

  const cityBuses = buses.filter(b => b.cityId === city.id);
  const activeBus = cityBuses.find(b => b.id === selectedBusId) || cityBuses[0] || buses[0];

  useEffect(() => {
    if (activeBus) {
      setTargetSpeed(activeBus.location?.speedKmh || 30);
      setCustomDelay(activeBus.delayMinutes || 0);
      setOccupancyPct(activeBus.occupancyPercent || 45);
    }
  }, [activeBus?.id]);

  useEffect(() => {
    const unsub = simulationEngine.subscribe(() => {
      setIsSimulating(simulationEngine.isSimulating());
      setSpeedMultiplier(simulationEngine.getSpeedMultiplier());
    });
    return unsub;
  }, []);

  const handleToggleSimulation = () => {
    simulationEngine.toggleSimulation();
    setIsSimulating(simulationEngine.isSimulating());
  };

  const handleSetMultiplier = (mult: number) => {
    simulationEngine.setSpeedMultiplier(mult);
    setSpeedMultiplier(mult);
  };

  const handleSpeedChange = (speed: number) => {
    setTargetSpeed(speed);
    if (activeBus) {
      simulationEngine.setBusSpeed(activeBus.id, speed);
    }
  };

  const handleApplyDelay = (delayMins: number) => {
    setCustomDelay(delayMins);
    if (activeBus) {
      simulationEngine.setBusDelay(activeBus.id, delayMins);
    }
  };

  const handleOccupancyChange = (pct: number) => {
    setOccupancyPct(pct);
    if (activeBus) {
      simulationEngine.setBusOccupancy(activeBus.id, pct);
    }
  };

  const handleResetAll = () => {
    simulationEngine.resetAllBuses();
  };

  const ais140Payload = activeBus ? {
    device_id: `AIS140-IND-${activeBus.id.toUpperCase()}`,
    vehicle_registration: activeBus.busNumber,
    route_id: activeBus.routeId,
    city_code: city.id.toUpperCase(),
    gps: {
      latitude: Number(activeBus.location?.lat.toFixed(6)),
      longitude: Number(activeBus.location?.lng.toFixed(6)),
      altitude_m: 552.4,
      bearing_deg: Math.round(activeBus.location?.bearing || 0),
      speed_kmh: activeBus.location?.speedKmh || 0,
      satellites: 11,
      fix_status: '3D_FIX'
    },
    transit_state: {
      status: activeBus.status,
      delay_minutes: activeBus.delayMinutes,
      next_stop_id: activeBus.location?.nextStopId,
      next_stop_name: activeBus.location?.nextStopName,
      eta_seconds: activeBus.location?.etaNextStopSeconds,
      distance_to_stop_m: activeBus.location?.distanceToNextStopMeters,
      stops_remaining: activeBus.location?.stopsRemaining
    },
    telemetry: {
      occupancy_percent: activeBus.occupancyPercent,
      passenger_count: activeBus.currentOccupancy,
      fuel_battery_pct: 82,
      emergency_sos: false,
      timestamp_epoch: Math.floor(Date.now() / 1000)
    }
  } : {};

  const copyTelemetryJson = () => {
    navigator.clipboard.writeText(JSON.stringify(ais140Payload, null, 2));
    setCopiedPayload(true);
    setTimeout(() => setCopiedPayload(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-950 rounded-3xl border border-amber-500/20 p-5 sm:p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-2xl bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/30">
            <Sliders className="h-6 w-6" />
          </div>
          <div>
            <div className="font-extrabold text-base sm:text-lg flex items-center gap-2">
              <span>AIS-140 IoT & Simulation Command Center</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-extrabold uppercase">
                Hardware Lab
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Broadcast virtual GPS telemetry, inject traffic congestion, simulate delays, and audit cloud schemas.
            </p>
          </div>
        </div>

        <button
          onClick={handleResetAll}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition shadow-xs shrink-0"
        >
          <RotateCcw className="h-4 w-4 text-amber-400" />
          <span>Reset All Fleet Positions</span>
        </button>
      </div>

      {/* Global Engine Master Controls */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Cpu className="h-4 w-4 text-indigo-600" />
          <span>Simulation Engine Master Controls</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Master Start/Stop */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
            <div className="text-xs text-slate-500 font-semibold">Movement Status</div>
            <div className="my-2.5">
              <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${isSimulating ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                <span>{isSimulating ? 'Broadcasting GPS' : 'Simulation Paused'}</span>
              </div>
            </div>
            <button
              onClick={handleToggleSimulation}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white shadow-xs transition ${
                isSimulating ? 'bg-slate-900 hover:bg-slate-800' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              {isSimulating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isSimulating ? 'Pause Movement' : 'Start Movement'}</span>
            </button>
          </div>

          {/* Speed Multiplier */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
            <div className="text-xs text-slate-500 font-semibold">Simulation Clock Speed</div>
            <div className="my-2.5 flex items-center gap-1.5">
              {[1, 2, 5, 10].map(mult => (
                <button
                  key={mult}
                  onClick={() => handleSetMultiplier(mult)}
                  className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition ${
                    speedMultiplier === mult
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {mult}x
                </button>
              ))}
            </div>
            <div className="text-[11px] text-slate-400">
              Accelerate traversal for fast hackathon demos.
            </div>
          </div>

          {/* Fleet Statistics */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
            <div className="text-xs text-slate-500 font-semibold">Active Fleet in {city.name}</div>
            <div className="my-2.5">
              <div className="text-2xl font-extrabold text-indigo-700 font-mono">
                {cityBuses.length} Buses
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Across {city.activeRoutes} municipal corridors
              </div>
            </div>
            <div className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Real-time GPS interpolation active</span>
            </div>
          </div>

          {/* Cloud Sync State */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
            <div className="text-xs text-slate-500 font-semibold">Data Pipeline Mode</div>
            <div className="my-2.5">
              <div className="text-xs font-bold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs">
                Firestore Reactive Schema
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-1">
                /buses, /routes, /bus_locations
              </div>
            </div>
            <div className="text-[11px] text-sky-600 font-bold">
              AIS-140 Protocol Compliant
            </div>
          </div>
        </div>
      </div>

      {/* Specific Bus Controller & GPS Telemetry Inspector */}
      {activeBus && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Column */}
          <div className="lg:col-span-1 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                Select Fleet Bus to Control:
              </label>
              <select
                value={activeBus.id}
                onChange={e => onSelectBusId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              >
                {cityBuses.map(bus => (
                  <option key={bus.id} value={bus.id}>
                    {bus.displayNumber} • {bus.busNumber} ({bus.route?.name.split('(')[0] || 'Transit'})
                  </option>
                ))}
              </select>
            </div>

            {/* Adjust Speed Slider */}
            <div className="pt-3.5 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span>Vehicle Speed:</span>
                <span className="text-indigo-600 font-extrabold font-mono text-sm">{targetSpeed} km/h</span>
              </div>
              <input
                type="range"
                min="0"
                max="65"
                value={targetSpeed}
                onChange={e => handleSpeedChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0 (Stopped)</span>
                <span>30 (Urban)</span>
                <span>65 (Highway)</span>
              </div>
            </div>

            {/* Delay Simulator */}
            <div className="pt-3.5 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-800 block mb-2 flex items-center justify-between">
                <span>Simulate Traffic Delay:</span>
                <span className={`text-[11px] font-extrabold ${customDelay > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {customDelay === 0 ? 'On-Time (0m)' : `+${customDelay} mins delay`}
                </span>
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {[0, 3, 8, 15].map(mins => (
                  <button
                    key={mins}
                    onClick={() => handleApplyDelay(mins)}
                    className={`py-2 rounded-xl text-xs font-bold transition ${
                      customDelay === mins
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {mins === 0 ? 'On-Time' : `+${mins}m`}
                  </button>
                ))}
              </div>
            </div>

            {/* Crowd Occupancy Slider */}
            <div className="pt-3.5 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-1.5">
                <span>Passenger Occupancy:</span>
                <span className="text-sky-600 font-extrabold font-mono">{occupancyPct}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={occupancyPct}
                onChange={e => handleOccupancyChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>Low (Seats)</span>
                <span>Medium (Standing)</span>
                <span>High (Full)</span>
              </div>
            </div>

            <button
              onClick={() => onTrackOnMap(activeBus)}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs shadow-xs transition"
            >
              Focus Vehicle on Live Map
            </button>
          </div>

          {/* Right 2 Columns: Live Coordinates & Raw IoT Payload Inspector */}
          <div className="lg:col-span-2 space-y-5">
            {/* Live GPS Coordinates Card */}
            <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-600" />
                  <span>Real-Time GPS Coordinates & Heading</span>
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>GPS Stream (1.2s Interval)</span>
                </div>
              </div>

              {activeBus.location && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-slate-400 font-medium text-[11px]">Latitude</div>
                    <div className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                      {activeBus.location.lat.toFixed(6)}° N
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-slate-400 font-medium text-[11px]">Longitude</div>
                    <div className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                      {activeBus.location.lng.toFixed(6)}° E
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-slate-400 font-medium text-[11px]">Heading Bearing</div>
                    <div className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                      {Math.round(activeBus.location.bearing)}° deg
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="text-slate-400 font-medium text-[11px]">Target Stop</div>
                    <div className="text-xs font-extrabold text-indigo-700 truncate mt-0.5">
                      {activeBus.location.nextStopName}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* AIS-140 IoT JSON Payload Inspector */}
            <div className="bg-slate-950 rounded-3xl border border-slate-800 p-5 sm:p-6 shadow-2xl text-slate-200">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-bold text-slate-200 tracking-wider">
                    AIS-140 Telemetry Ingestion Payload (JSON)
                  </span>
                </div>
                <button
                  onClick={copyTelemetryJson}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-semibold border border-slate-700 transition"
                >
                  {copiedPayload ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedPayload ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                Standard AIS-140 payload format ingested from physical onboard vehicle transponders to Firestore.
              </p>

              <pre className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-56 leading-relaxed">
                {JSON.stringify(ais140Payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
