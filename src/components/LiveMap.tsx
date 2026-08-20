import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Bus, BusLocation, City, Route, LiveBusData, Stop } from '../types';
import { busService } from '../services/busService';
import { simulationEngine } from '../services/simulationEngine';
import {
  Navigation,
  Radio,
  Clock,
  Gauge,
  Users,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Layers,
  Locate,
  Maximize2,
  X,
  Play,
  Pause,
  ArrowRight,
  ShieldCheck,
  Zap,
  Activity,
  MapPin
} from 'lucide-react';

interface LiveMapProps {
  city: City;
  routes: Route[];
  liveBuses: LiveBusData[];
  selectedBusId?: string | null;
  selectedRouteId?: string | null;
  userLocation?: { lat: number; lng: number } | null;
  focusCoords?: { lat: number; lng: number; title?: string } | null;
  onSelectBus: (bus: LiveBusData | null) => void;
  onSelectRoute: (route: Route | null) => void;
  onOpenTimetable: (route: Route) => void;
  onOpenSimulator: (busId: string) => void;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  city,
  routes,
  liveBuses,
  selectedBusId,
  selectedRouteId,
  userLocation,
  focusCoords,
  onSelectBus,
  onSelectRoute,
  onOpenTimetable,
  onOpenSimulator
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const busMarkersRef = useRef<Map<string, L.Marker>>(new Map());
  const stopMarkersRef = useRef<L.LayerGroup | null>(null);
  const routePolylinesRef = useRef<Map<string, L.Polyline>>(new Map());
  const userMarkerRef = useRef<L.Marker | null>(null);
  const focusMarkerRef = useRef<L.Marker | null>(null);

  const [filterRouteId, setFilterRouteId] = useState<string>(selectedRouteId || 'all');
  const [showStops, setShowStops] = useState(true);
  const [isSimulating, setIsSimulating] = useState(simulationEngine.isSimulating());

  // Synchronize route filter when selectedRouteId prop changes
  useEffect(() => {
    if (selectedRouteId) {
      setFilterRouteId(selectedRouteId);
    } else {
      setFilterRouteId('all');
    }
  }, [selectedRouteId, city.id]);

  const selectedBus = liveBuses.find(b => b.id === selectedBusId) || null;
  const activeRoute = routes.find(r => r.id === filterRouteId) || (selectedBus ? routes.find(r => r.id === selectedBus.routeId) : null);

  // Initialize Map & Resize handling
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [city.centerLat, city.centerLng],
      zoom: city.zoom,
      zoomControl: false
    });

    // CartoDB Voyager tiles for modern transit look
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
      maxZoom: 19
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    stopMarkersRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    // Invalidate size once rendered
    const timeout = setTimeout(() => {
      map.invalidateSize();
    }, 250);

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      clearTimeout(timeout);
      resizeObserver.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Center when focusCoords prop is provided
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !focusCoords) return;

    map.setView([focusCoords.lat, focusCoords.lng], 16, { animate: true });

    if (focusMarkerRef.current) {
      focusMarkerRef.current.remove();
    }

    const pinIcon = L.divIcon({
      className: 'custom-focus-marker',
      html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center;">
          <div style="position: absolute; width: 36px; height: 36px; background: #6366f1; border-radius: 50%; opacity: 0.3; animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;"></div>
          <div style="background: #4f46e5; color: white; padding: 5px 10px; border-radius: 10px; font-weight: 800; font-size: 11px; box-shadow: 0 4px 12px rgba(0,0,0,0.35); white-space: nowrap; border: 1.5px solid #ffffff;">
            📍 ${focusCoords.title || 'Target Location'}
          </div>
        </div>
      `,
      iconSize: [140, 36],
      iconAnchor: [70, 18]
    });

    focusMarkerRef.current = L.marker([focusCoords.lat, focusCoords.lng], { icon: pinIcon }).addTo(map);
  }, [focusCoords]);

  // Update center when city changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([city.centerLat, city.centerLng], city.zoom);
    }
  }, [city.id]);

  // Render Polylines for routes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old polylines
    routePolylinesRef.current.forEach(p => p.remove());
    routePolylinesRef.current.clear();

    const cityRoutes = routes.filter(r => r.cityId === city.id);
    const visibleRoutes = filterRouteId === 'all' 
      ? cityRoutes 
      : cityRoutes.filter(r => r.id === filterRouteId);

    visibleRoutes.forEach(route => {
      const isFocused = filterRouteId === route.id || (selectedBus && selectedBus.routeId === route.id);
      
      // Shadow line
      const shadowPolyline = L.polyline(route.pathCoordinates as [number, number][], {
        color: '#0f172a',
        weight: isFocused ? 7 : 4,
        opacity: isFocused ? 0.2 : 0.08,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);

      // Main route polyline
      const polyline = L.polyline(route.pathCoordinates as [number, number][], {
        color: route.color || '#4f46e5',
        weight: isFocused ? 5 : 3.5,
        opacity: isFocused ? 0.95 : 0.5,
        dashArray: isFocused ? undefined : '5, 8',
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);

      polyline.bindTooltip(`<strong>${route.routeNumber}</strong> - ${route.name.split('(')[0]}`, {
        sticky: true,
        className: 'font-sans text-xs'
      });

      polyline.on('click', () => {
        setFilterRouteId(route.id);
        onSelectRoute(route);
      });

      routePolylinesRef.current.set(route.id, polyline);
    });
  }, [routes, city.id, filterRouteId, selectedBusId]);

  // Render Bus Stops
  useEffect(() => {
    if (!stopMarkersRef.current) return;
    stopMarkersRef.current.clearLayers();

    if (!showStops) return;

    const cityRoutes = routes.filter(r => r.cityId === city.id);
    const relevantRoutes = filterRouteId === 'all'
      ? cityRoutes
      : cityRoutes.filter(r => r.id === filterRouteId);

    const renderedStopIds = new Set<string>();

    relevantRoutes.forEach(route => {
      route.stops.forEach(stop => {
        if (renderedStopIds.has(stop.id)) return;
        renderedStopIds.add(stop.id);

        const isTerminal = stop.id === route.originStopId || stop.id === route.destinationStopId;

        const stopIcon = L.divIcon({
          className: 'custom-stop-marker',
          html: `
            <div style="
              width: ${isTerminal ? '14px' : '10px'};
              height: ${isTerminal ? '14px' : '10px'};
              background: ${isTerminal ? '#4f46e5' : '#ffffff'};
              border: 2px solid ${isTerminal ? '#ffffff' : '#475569'};
              border-radius: 50%;
              box-shadow: 0 1px 4px rgba(0,0,0,0.3);
            "></div>
          `,
          iconSize: [isTerminal ? 14 : 10, isTerminal ? 14 : 10],
          iconAnchor: [isTerminal ? 7 : 5, isTerminal ? 7 : 5]
        });

        const marker = L.marker([stop.lat, stop.lng], { icon: stopIcon })
          .bindPopup(`
            <div style="padding: 10px; font-family: system-ui; max-width: 220px;">
              <div style="font-size: 10px; font-weight: 800; color: #6366f1; text-transform: uppercase; letter-spacing: 0.05em;">Transit Station</div>
              <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">${stop.name}</div>
              ${stop.localName ? `<div style="font-size: 11px; color: #64748b;">${stop.localName}</div>` : ''}
              <div style="font-size: 11px; color: #475569; margin-top: 6px; padding-top: 4px; border-top: 1px solid #f1f5f9;">
                Zone: <strong>${stop.zone}</strong>
              </div>
            </div>
          `);

        stopMarkersRef.current?.addLayer(marker);
      });
    });
  }, [routes, city.id, filterRouteId, showStops]);

  // Render User GPS Marker
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (userLocation) {
      if (!userMarkerRef.current) {
        const userIcon = L.divIcon({
          className: 'custom-user-marker',
          html: `
            <div style="position: relative; width: 24px; height: 24px;">
              <div style="position: absolute; inset: 0; background: #0ea5e9; border-radius: 50%; opacity: 0.4; animation: ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
              <div style="position: absolute; inset: 3px; background: #0284c7; border: 2.5px solid #ffffff; border-radius: 50%; box-shadow: 0 2px 10px rgba(0,0,0,0.35);"></div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        userMarkerRef.current = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
          .bindPopup(`<strong>Your GPS Location</strong><br>Commuter Anchor`)
          .addTo(map);
      } else {
        userMarkerRef.current.setLatLng([userLocation.lat, userLocation.lng]);
      }
    }
  }, [userLocation]);

  // Update Bus Markers in Real Time
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const visibleBuses = liveBuses.filter(b => {
      if (b.cityId !== city.id) return false;
      if (filterRouteId !== 'all' && b.routeId !== filterRouteId) return false;
      return true;
    });

    const activeBusIds = new Set<string>();

    visibleBuses.forEach(bus => {
      if (!bus.location) return;
      activeBusIds.add(bus.id);

      const isSelected = selectedBusId === bus.id;
      const bearing = bus.location.bearing || 0;
      const statusColor = bus.status === 'delayed' ? '#f59e0b' : bus.status === 'boarding' ? '#0284c7' : '#10b981';

      // Custom animated Bus Icon with rotation indicator and route number badge
      const busIcon = L.divIcon({
        className: 'custom-bus-marker',
        html: `
          <div style="
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            transform: scale(${isSelected ? '1.18' : '1.0'});
            z-index: ${isSelected ? 50 : 20};
          ">
            <!-- Pulsing outer ring -->
            <div style="
              position: absolute;
              width: 44px;
              height: 44px;
              border-radius: 50%;
              background: ${statusColor};
              opacity: ${isSelected ? '0.35' : '0.15'};
              animation: ping 2.5s cubic-bezier(0,0,0.2,1) infinite;
            "></div>

            <!-- Main Bus Badge -->
            <div style="
              position: relative;
              background: ${isSelected ? '#1e1b4b' : '#0f172a'};
              color: #ffffff;
              padding: 4px 8px;
              border-radius: 12px;
              border: 2px solid ${statusColor};
              box-shadow: 0 4px 14px rgba(0,0,0,0.4);
              font-family: system-ui, sans-serif;
              font-size: 11px;
              font-weight: 800;
              display: flex;
              align-items: center;
              gap: 5px;
              white-space: nowrap;
            ">
              <!-- Directional heading triangle -->
              <div style="
                width: 0;
                height: 0;
                border-left: 4px solid transparent;
                border-right: 4px solid transparent;
                border-bottom: 7px solid #38bdf8;
                transform: rotate(${bearing}deg);
                display: inline-block;
              "></div>
              <span>${bus.displayNumber}</span>
            </div>
          </div>
        `,
        iconSize: [64, 36],
        iconAnchor: [32, 18]
      });

      const existingMarker = busMarkersRef.current.get(bus.id);

      if (existingMarker) {
        existingMarker.setLatLng([bus.location.lat, bus.location.lng]);
        existingMarker.setIcon(busIcon);
      } else {
        const marker = L.marker([bus.location.lat, bus.location.lng], { icon: busIcon })
          .addTo(map);

        marker.on('click', () => {
          onSelectBus(bus);
        });

        busMarkersRef.current.set(bus.id, marker);
      }
    });

    // Remove markers for buses no longer in view
    busMarkersRef.current.forEach((marker, busId) => {
      if (!activeBusIds.has(busId)) {
        marker.remove();
        busMarkersRef.current.delete(busId);
      }
    });
  }, [liveBuses, city.id, filterRouteId, selectedBusId]);

  // Center on selected bus
  useEffect(() => {
    if (selectedBus && selectedBus.location && mapInstanceRef.current) {
      mapInstanceRef.current.panTo([selectedBus.location.lat, selectedBus.location.lng], {
        animate: true,
        duration: 0.8
      });
    }
  }, [selectedBusId]);

  const handleCenterCity = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([city.centerLat, city.centerLng], city.zoom);
    }
  };

  const handleCenterUser = () => {
    if (userLocation && mapInstanceRef.current) {
      mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 15);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-8.5rem)] min-h-[540px] rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100 flex flex-col md:flex-row">
      {/* Map Filter & Simulation Control Overlay */}
      <div className="absolute top-4 left-4 z-30 flex flex-wrap items-center gap-2 max-w-[calc(100%-2rem)]">
        {/* Route Filter Dropdown */}
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-1 shadow-lg border border-slate-200/90 flex items-center gap-1.5">
          <Layers className="h-4 w-4 text-indigo-600 ml-2" />
          <select
            value={filterRouteId}
            onChange={e => {
              setFilterRouteId(e.target.value);
              const r = routes.find(rt => rt.id === e.target.value) || null;
              onSelectRoute(r);
            }}
            className="bg-transparent text-xs font-bold text-slate-800 py-1.5 pr-3 pl-1 focus:outline-hidden cursor-pointer"
          >
            <option value="all">All {city.name} Corridors ({routes.filter(r => r.cityId === city.id).length})</option>
            {routes.filter(r => r.cityId === city.id).map(r => (
              <option key={r.id} value={r.id}>
                {r.routeNumber} - {r.name.split('(')[0]}
              </option>
            ))}
          </select>
        </div>

        {/* Toggle Stops Pill */}
        <button
          onClick={() => setShowStops(!showStops)}
          className={`px-3 py-2 rounded-2xl text-xs font-bold backdrop-blur-md shadow-md border transition ${
            showStops
              ? 'bg-white/95 text-slate-800 border-slate-200 hover:bg-slate-50'
              : 'bg-slate-900/90 text-slate-200 border-slate-700'
          }`}
        >
          {showStops ? 'Hide Stops' : 'Show Stops'}
        </button>

        {/* Simulation indicator */}
        <button
          onClick={() => {
            simulationEngine.toggleSimulation();
            setIsSimulating(simulationEngine.isSimulating());
          }}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold backdrop-blur-md shadow-md border transition ${
            isSimulating
              ? 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-700 shadow-emerald-600/20'
              : 'bg-amber-600 text-white border-amber-500 hover:bg-amber-700 shadow-amber-600/20'
          }`}
        >
          {isSimulating ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{isSimulating ? 'Simulating GPS' : 'Resume Sim'}</span>
        </button>
      </div>

      {/* Map Control Buttons on top right */}
      <div className="absolute top-4 right-4 z-30 flex flex-col gap-2">
        <button
          onClick={handleCenterCity}
          className="p-2.5 bg-white/95 backdrop-blur-md hover:bg-white text-slate-700 hover:text-indigo-600 rounded-2xl shadow-md border border-slate-200 transition"
          title="Center City"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
        {userLocation && (
          <button
            onClick={handleCenterUser}
            className="p-2.5 bg-white/95 backdrop-blur-md hover:bg-white text-sky-600 rounded-2xl shadow-md border border-slate-200 transition"
            title="My GPS Location"
          >
            <Locate className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Leaflet Map Canvas */}
      <div className="flex-1 w-full h-full relative" ref={mapContainerRef} />

      {/* Selected Bus Inspection Drawer / Sidebar */}
      {selectedBus && selectedBus.location && (
        <div className="absolute bottom-4 left-4 right-4 md:static md:w-[380px] md:h-full bg-white/98 backdrop-blur-md md:border-l border-slate-200 z-30 p-5 md:p-6 shadow-2xl md:shadow-none flex flex-col justify-between overflow-y-auto max-h-[65vh] md:max-h-full rounded-3xl md:rounded-none animate-in slide-in-from-bottom md:slide-in-from-right">
          <div>
            {/* Header & Close */}
            <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-md shadow-indigo-600/30">
                  {selectedBus.displayNumber}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm sm:text-base text-slate-900">{selectedBus.busNumber}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                      selectedBus.status === 'delayed'
                        ? 'bg-amber-100 text-amber-900 border border-amber-200'
                        : selectedBus.status === 'boarding'
                        ? 'bg-sky-100 text-sky-900 border border-sky-200'
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    }`}>
                      {selectedBus.status === 'delayed'
                        ? `Delayed +${selectedBus.delayMinutes}m`
                        : selectedBus.status === 'boarding'
                        ? 'Boarding Passengers'
                        : 'On-Time'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    {selectedBus.vehicleType} • {selectedBus.capacity} Capacity
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectBus(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Next Stop Live Countdown Hero Card */}
            <div className="my-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-50/90 via-sky-50/60 to-indigo-50/90 border border-indigo-100/90 shadow-2xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-1">
                <span className="tracking-wider uppercase text-[10px]">NEXT ARRIVAL STOP</span>
                <span className="text-indigo-600 font-extrabold flex items-center gap-1 font-mono text-[11px]">
                  <Zap className="h-3 w-3 fill-indigo-600" />
                  AIS-140 Live
                </span>
              </div>
              <div className="font-extrabold text-base sm:text-lg text-slate-900 mb-3">
                {selectedBus.location.nextStopName}
              </div>

              {/* Progress bar simulation */}
              <div className="w-full bg-indigo-200/50 rounded-full h-2 mb-3 overflow-hidden">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(10, Math.min(95, 100 - (selectedBus.location.distanceToNextStopMeters / 15)))}%`
                  }}
                />
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-indigo-100/80 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">ETA:</span>{' '}
                  <strong className="text-emerald-700 font-extrabold text-sm sm:text-base font-mono">
                    {busService.formatEta(selectedBus.location.etaNextStopSeconds)}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Distance:</span>{' '}
                  <strong className="text-slate-800 font-bold font-mono">
                    {selectedBus.location.distanceToNextStopMeters > 1000
                      ? `${(selectedBus.location.distanceToNextStopMeters / 1000).toFixed(1)} km`
                      : `${selectedBus.location.distanceToNextStopMeters} m`}
                  </strong>
                </div>
              </div>
            </div>

            {/* Telemetry Metrics */}
            <div className="grid grid-cols-2 gap-2.5 mb-3.5 text-xs">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">
                  <Gauge className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Live Speed</span>
                </div>
                <div className="text-base font-extrabold text-slate-900 mt-1 font-mono">
                  {selectedBus.location.speedKmh} <span className="text-xs font-normal text-slate-500">km/h</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-sky-600" />
                  <span>Occupancy</span>
                </div>
                <div className="text-xs font-bold text-slate-800 mt-1 flex items-center gap-1">
                  <span>{selectedBus.currentOccupancy.split('(')[0]}</span>
                  <span className="text-slate-400 font-mono">({selectedBus.occupancyPercent}%)</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1.5 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full ${
                      selectedBus.occupancyPercent > 80 ? 'bg-rose-500' : selectedBus.occupancyPercent > 50 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${selectedBus.occupancyPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Driver & Route info */}
            <div className="space-y-2 text-xs py-2.5 border-t border-slate-100">
              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-400 font-medium">Assigned Route:</span>
                <span className="font-bold text-slate-800">{selectedBus.route?.name.split('(')[0]}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-400 font-medium">Pilot / Driver:</span>
                <span className="font-semibold text-slate-700">{selectedBus.driverName}</span>
              </div>
              <div className="flex items-center justify-between text-slate-600">
                <span className="text-slate-400 font-medium">Commuter Fare:</span>
                <span className="font-extrabold text-slate-900">₹{selectedBus.baseFare} onwards</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-3.5 border-t border-slate-100">
            {selectedBus.route && (
              <button
                onClick={() => onOpenTimetable(selectedBus.route!)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-xs shadow-xs transition"
              >
                <span>View Full Route Timetable</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              onClick={() => onOpenSimulator(selectedBus.id)}
              className="w-full py-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 font-bold text-xs transition"
            >
              Control in Simulator Lab
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
