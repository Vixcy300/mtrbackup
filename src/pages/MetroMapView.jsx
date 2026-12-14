import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import L from 'leaflet';
import {
  Search,
  X,
  ArrowLeft,
  ArrowUpDown,
  Maximize2,
  ExternalLink,
  Route,
  LocateFixed,
  Navigation,
  Eye,
  Car,
  Bike,
  BatteryCharging,
  MapPin,
  Bus,
  ChevronLeft,
  ChevronRight,
  Tag,
  TrainFront,
  Clock,
  Check,
  ChevronDown,
  Info
} from 'lucide-react';
import {
  METRO_LINES_GEO,
  CORRIDOR_TIMINGS,
  calculateDistanceKm,
  estimateCmrlFare,
  getISTScheduleDayType,
  getGoogleMapsDirectionsUrl,
  getGoogleStreetViewUrl
} from '../data/chennaiMetroGeo';
import {
  getEstimatedActiveTrains,
  getStationUpcomingEstimates,
  TRACKING_META
} from '../services/trainTrackingEngine';

const MAP_TILES = {
  cartoLight: {
    name: 'Transit',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    subdomains: ['a', 'b', 'c']
  },
  googleRoad: {
    name: 'Road',
    url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
    attribution: '© Google Maps'
  },
  googleSat: {
    name: 'Satellite',
    url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    attribution: '© Google Maps Satellite'
  }
};

const LINE_THEMES = {
  line1: {
    shortName: 'Blue',
    fullName: 'Blue Line',
    code: 'L1',
    hex: '#2563eb',
    activeBtn: 'bg-blue-600 text-white shadow-xs',
    badge: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20',
    text: 'text-blue-700',
    dot: 'bg-blue-600'
  },
  line2: {
    shortName: 'Green',
    fullName: 'Green Line',
    code: 'L2',
    hex: '#059669',
    activeBtn: 'bg-emerald-600 text-white shadow-xs',
    badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
    text: 'text-emerald-700',
    dot: 'bg-emerald-600'
  },
  line4: {
    shortName: 'Yellow',
    fullName: 'Yellow Line',
    code: 'C4',
    hex: '#d97706',
    activeBtn: 'bg-amber-600 text-white shadow-xs',
    badge: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20',
    text: 'text-amber-700',
    dot: 'bg-amber-500'
  }
};

const CHENNAI_CENTER = [13.05, 80.225];
const DEFAULT_ZOOM = 12;

// Must match the interval used for tracking ticks so markers glide continuously between updates.
const TRACKING_TICK_MS = 2000;

const THIN_SCROLLBAR =
  '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-slate-300';

/**
 * Self-contained styles for the live train markers.
 * Design: a round line-coloured badge with a white train glyph (never rotates, so it never
 * appears upside-down), a heading chevron that rotates around the badge, a soft motion trail
 * behind it, and a slow radar pulse. Position glides linearly between ticks.
 */
const TRAIN_MARKER_CSS = `
.custom-estimated-train-pin {
  background: transparent;
  border: none;
}
.metro-map-gliding .custom-estimated-train-pin.mt-ready {
  transition: transform ${TRACKING_TICK_MS}ms linear;
}
.mt-train {
  position: relative;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.mt-pulse {
  position: absolute;
  width: 26px;
  height: 26px;
  border-radius: 9999px;
  background: var(--tc);
  opacity: 0;
  animation: mt-pulse 2.8s cubic-bezier(0.2, 0.6, 0.3, 1) infinite;
  pointer-events: none;
}
@keyframes mt-pulse {
  0%   { transform: scale(0.95); opacity: 0.4; }
  70%  { opacity: 0; }
  100% { transform: scale(2.2);  opacity: 0; }
}
.mt-rotor {
  position: absolute;
  inset: 0;
  transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
  pointer-events: none;
}
.mt-trail {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 7px;
  height: 20px;
  margin-left: -3.5px;
  transform: translateY(6px);
  border-radius: 9999px;
  background: linear-gradient(to bottom, var(--tc), transparent);
  opacity: 0.5;
}
.mt-chev {
  position: absolute;
  top: 1px;
  left: 50%;
  width: 14px;
  height: 9px;
  margin-left: -7px;
  filter: drop-shadow(0 1px 1.5px rgba(15, 23, 42, 0.45));
}
.mt-badge {
  position: relative;
  z-index: 2;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--tc);
  background-image: linear-gradient(160deg, rgba(255, 255, 255, 0.28), rgba(0, 0, 0, 0.14));
  box-shadow: 0 0 0 2.5px #ffffff, 0 4px 10px rgba(15, 23, 42, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.custom-estimated-train-pin:hover .mt-badge {
  transform: scale(1.1);
}
.custom-estimated-train-pin.mt-selected .mt-badge {
  transform: scale(1.2);
  box-shadow: 0 0 0 2.5px #ffffff, 0 0 0 5px var(--tc), 0 6px 14px rgba(15, 23, 42, 0.4);
}
@media (prefers-reduced-motion: reduce) {
  .mt-pulse { animation: none; }
  .mt-rotor { transition: none; }
}
`;

function normalizeName(str = '') {
  return str
    .toLowerCase()
    .replace(/\bmetro\b/g, '')
    .replace(/\bstation\b/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function formatDistance(km) {
  if (typeof km !== 'number' || Number.isNaN(km)) return '';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

// Keeps CSS rotation on the shortest path (e.g. 350° -> 10° turns +20°, not -340°).
function unwrapAngle(prev, target) {
  if (typeof prev !== 'number') return target;
  const delta = ((((target - prev) % 360) + 540) % 360) - 180;
  return prev + delta;
}

function buildTrainIconHtml(color, angle) {
  return `
    <div class="mt-train" style="--tc:${color};">
      <span class="mt-pulse"></span>
      <div class="mt-rotor" style="transform:rotate(${angle}deg);">
        <span class="mt-trail"></span>
        <svg class="mt-chev" viewBox="0 0 14 9" fill="none">
          <path d="M1.5 7.5 L7 1.8 L12.5 7.5" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M1.5 7.5 L7 1.8 L12.5 7.5" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="mt-badge">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="3" width="14" height="14" rx="3.5"/>
          <path d="M5 10.5h14"/>
          <circle cx="9" cy="14" r="0.7" fill="#ffffff"/>
          <circle cx="15" cy="14" r="0.7" fill="#ffffff"/>
          <path d="M8 21l2-4M16 21l-2-4"/>
        </svg>
      </div>
    </div>
  `;
}

const DAY_TYPE_LABELS = {
  weekday: 'Mon–Fri',
  saturday: 'Saturday',
  sunday: 'Sunday / Holiday'
};

// "23:00" -> "11:00 PM" (leaves anything that isn't HH:MM untouched)
function to12h(hhmm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return hhmm || '—';
  const h = Number(m[1]);
  const suffix = h >= 12 && h < 24 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${m[2]} ${suffix}`;
}

// "Wimco Depot 05:03" -> { place: 'Wimco Depot', time: '5:03 AM' }
function splitSched(str) {
  const m = /^(.*?)\s*(\d{1,2}:\d{2})$/.exec(String(str || '').trim());
  return m
    ? { place: m[1] || '—', time: to12h(m[2]) }
    : { place: str || '—', time: '' };
}

// 497 -> "8h 17m", 8 -> "8 min"
function formatMins(mins) {
  if (typeof mins !== 'number' || Number.isNaN(mins)) return '—';
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

export default function MetroMapView({
  parkingSummary,
  parkingStations,
  parkingCapacity = {},
  parkingAvailability = [],
  officialStationParkingMap = null
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const layerGroupRef = useRef(null);
  const routeLayerRef = useRef(null);
  const trainLayerRef = useRef(null);
  const trainMarkersMapRef = useRef(new Map());
  const trainAnglesRef = useRef(new Map());
  const userMarkerRef = useRef(null);

  const [activeTile, setActiveTile] = useState('googleRoad');
  const [showLabels, setShowLabels] = useState(false);

  // Schedule-Based Live Train Tracking state
  const [showEstimatedTrains, setShowEstimatedTrains] = useState(true);
  const [trainDirectionFilter, setTrainDirectionFilter] = useState('all'); // 'all' | 'A' | 'B'
  const [manualDayType, setManualDayType] = useState(null); // null = automatic IST midnight rollover
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [trackingTick, setTrackingTick] = useState(() => Date.now());
  const scheduleDayType = manualDayType || getISTScheduleDayType(new Date(trackingTick));

  // Exclusive corridor selection: 'all' | 'line1' | 'line2' | 'line4'
  const [selectedLine, setSelectedLine] = useState('all');
  const [sidebarMode, setSidebarMode] = useState('directory'); // 'directory' | 'planner'
  const [mobileView, setMobileView] = useState('map'); // 'map' | 'directory' | 'planner'
  const [selectedStationId, setSelectedStationId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [attributeFilter, setAttributeFilter] = useState('all'); // 'all' | 'parking' | 'interchange' | 'underground'

  // Trip Planner State
  const [originId, setOriginId] = useState('');
  const [destId, setDestId] = useState('');

  // In-App Clean Custom Station Picker Modal State
  const [stationPickerTarget, setStationPickerTarget] = useState(null); // 'origin' | 'dest' | null
  const [stationPickerSearch, setStationPickerSearch] = useState('');
  const [stationPickerLineFilter, setStationPickerLineFilter] = useState('all'); // 'all' | 'line1' | 'line2' | 'line4'

  // User Geolocation
  const [userLocation, setUserLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedStationId(null);
        setSelectedTrain(null);
        setStationPickerTarget(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Smooth schedule-based train position timer (zero API calls, cleaned up on unmount)
  useEffect(() => {
    if (!showEstimatedTrains) return;
    const interval = setInterval(() => {
      setTrackingTick(Date.now());
    }, TRACKING_TICK_MS);
    return () => clearInterval(interval);
  }, [showEstimatedTrains]);

  const liveTracking = useMemo(() => {
    return getEstimatedActiveTrains({
      corridorKey: selectedLine,
      directionFilter: trainDirectionFilter,
      dayTypeOverride: scheduleDayType,
      now: new Date(trackingTick)
    });
  }, [selectedLine, trainDirectionFilter, scheduleDayType, trackingTick]);

  const activeSelectedTrain = useMemo(() => {
    if (!selectedTrain) return null;
    return liveTracking.trains.find(t => t.id === selectedTrain.id) || selectedTrain;
  }, [selectedTrain, liveTracking]);

  // Invalidate map size on mobile view switch
  useEffect(() => {
    if (mapInstanceRef.current) {
      setTimeout(() => {
        mapInstanceRef.current?.invalidateSize();
      }, 150);
    }
  }, [mobileView]);

  // Strict parking lookup map
  const parkingLookup = useMemo(() => {
    const map = new Map();
    if (!parkingStations || !Array.isArray(parkingStations)) return map;

    parkingStations.forEach(lineObj => {
      const cats = lineObj.categories || [];
      const getSeries = (name) =>
        lineObj.series?.find(s => s.name.toLowerCase() === name.toLowerCase())?.data || [];

      const totals = getSeries('Total Vehicles');
      const bikes = getSeries('Bike');
      const cars = getSeries('Car');
      const eTwo = getSeries('e-Two Wheeler');
      const eFour = getSeries('e-Four Wheeler');

      cats.forEach((cat, idx) => {
        const key = normalizeName(cat);
        if (!key) return;
        map.set(key, {
          rawName: cat,
          total: totals[idx] || 0,
          bike: bikes[idx] || 0,
          car: cars[idx] || 0,
          ev: (eTwo[idx] || 0) + (eFour[idx] || 0)
        });
      });
    });

    return map;
  }, [parkingStations]);

  const allGeoNormalizedNames = useMemo(() => {
    const set = new Set();
    Object.values(METRO_LINES_GEO).forEach(line => {
      (line.stations || []).forEach(st => set.add(normalizeName(st.name)));
    });
    return set;
  }, []);

  const officialCapacityLookup = useMemo(() => {
    const byCode = new Map();
    const byNorm = new Map();
    if (officialStationParkingMap && typeof officialStationParkingMap.entries === 'function') {
      for (const [sName, sData] of officialStationParkingMap.entries()) {
        const mapped = {
          totalCapacity: sData.totalCapacity,
          availableSlots: sData.availableSlots ?? sData.totalAvailable,
          totalOccupied: sData.totalOccupied,
          bikeOccupied: sData.twoWheelerOccupied || 0,
          carOccupied: sData.threeNFourWheelerOccupied || 0,
          hTwoOccupied: sData.hTwoWheelerOccupied || 0,
          hFourOccupied: sData.hFourWheelerOccupied || 0
        };
        if (sData.stationCode) byCode.set(String(sData.stationCode).toUpperCase(), mapped);
        const norm = normalizeName(sName);
        if (norm) byNorm.set(norm, mapped);
      }
    }
    return { byCode, byNorm };
  }, [officialStationParkingMap]);

  const getParkingForStation = useCallback(
    (stationName, stationId = '') => {
      const clean = normalizeName(stationName);
      if (!clean) return null;

      let record = parkingLookup.get(clean);

      if (!record && parkingLookup.size > 0) {
        for (const [k, val] of parkingLookup.entries()) {
          if (allGeoNormalizedNames.has(k) && k !== clean) continue;
          if (
            (k.length >= 5 && clean.includes(k)) ||
            (clean.length >= 5 && k.includes(clean))
          ) {
            const hasDistinctToken =
              clean.includes('depot') !== k.includes('depot') ||
              clean.includes('theradi') !== k.includes('theradi');
            if (!hasDistinctToken) {
              record = val;
              break;
            }
          }
        }
      }

      // Resolve live parking bay availability (matches LiveParkingView directly)
      const codeUpper = String(stationId || '').toUpperCase();
      const baseCode = codeUpper.replace(/[0-9]+$/, '');
      const cap =
        officialCapacityLookup.byCode.get(codeUpper) ||
        officialCapacityLookup.byCode.get(baseCode) ||
        officialCapacityLookup.byNorm.get(clean) ||
        parkingCapacity[stationName] ||
        parkingCapacity[clean] ||
        Object.entries(parkingCapacity).find(([k]) => {
          const nk = normalizeName(k);
          if (!nk) return false;
          if (nk === clean) return true;
          const hasDistinctToken =
            clean.includes('depot') !== nk.includes('depot') ||
            clean.includes('theradi') !== nk.includes('theradi');
          if (hasDistinctToken) return false;
          return (nk.length >= 5 && clean.includes(nk)) || (clean.length >= 5 && nk.includes(clean));
        })?.[1];

      if (!record && !cap) return null;

      const totalCapacity = cap?.totalCapacity ?? null;
      const availableSlots =
        cap?.availableSlots !== undefined
          ? cap.availableSlots
          : totalCapacity !== null && record
          ? Math.max(0, totalCapacity - record.total)
          : null;
      const totalOccupied =
        cap?.totalOccupied !== undefined
          ? cap.totalOccupied
          : totalCapacity !== null && availableSlots !== null
          ? Math.max(0, totalCapacity - availableSlots)
          : record?.total ?? 0;

      const utilizationPct =
        totalCapacity && totalCapacity > 0
          ? Math.min(100, (totalOccupied / totalCapacity) * 100)
          : null;

      let statusPill = 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20';
      let statusDot = 'bg-emerald-500';
      let demandLabel = 'Available';

      if (availableSlots !== null && availableSlots === 0 && totalCapacity > 0) {
        statusPill = 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20';
        statusDot = 'bg-rose-500';
        demandLabel = 'Full';
      } else if (utilizationPct !== null) {
        if (utilizationPct >= 75) {
          statusPill = 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20';
          statusDot = 'bg-amber-500';
          demandLabel = 'Filling Up';
        } else if (utilizationPct >= 50) {
          statusPill = 'bg-yellow-50 text-yellow-800 ring-1 ring-inset ring-yellow-600/20';
          statusDot = 'bg-yellow-500';
          demandLabel = 'Moderate';
        }
      } else if ((record?.total || 0) >= 900) {
        statusPill = 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20';
        statusDot = 'bg-rose-500';
        demandLabel = 'High Demand';
      } else if ((record?.total || 0) >= 350) {
        statusPill = 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20';
        statusDot = 'bg-amber-500';
        demandLabel = 'Moderate';
      }

      return {
        rawName: record?.rawName || stationName,
        total: record?.total ?? totalOccupied,
        bike: record?.bike ?? cap?.bikeOccupied ?? 0,
        car: record?.car ?? cap?.carOccupied ?? 0,
        ev: record?.ev ?? ((cap?.hTwoOccupied || 0) + (cap?.hFourOccupied || 0)),
        totalCapacity,
        totalOccupied,
        availableSlots,
        utilizationPct,
        statusPill,
        statusDot,
        demandLabel
      };
    },
    [parkingLookup, parkingCapacity, officialCapacityLookup, allGeoNormalizedNames]
  );

  // Corridor Metadata
  const lineEntries = useMemo(() => {
    return Object.entries(METRO_LINES_GEO).map(([key, data]) => {
      const stations = data.stations || [];
      const track = data.routeTrack || [];
      let lengthKm = 0;
      if (track.length >= 2) {
        for (let i = 1; i < track.length; i++) {
          lengthKm += calculateDistanceKm(
            track[i - 1][0],
            track[i - 1][1],
            track[i][0],
            track[i][1]
          );
        }
      } else {
        for (let i = 1; i < stations.length; i++) {
          lengthKm += calculateDistanceKm(
            stations[i - 1].lat,
            stations[i - 1].lng,
            stations[i].lat,
            stations[i].lng
          );
        }
      }

      const theme = LINE_THEMES[key] || {
        shortName: data.name,
        fullName: data.name,
        code: key.toUpperCase(),
        hex: data.color || '#2563eb',
        activeBtn: 'bg-slate-900 text-white shadow-xs',
        badge: 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-600/15',
        text: 'text-slate-700',
        dot: 'bg-slate-600'
      };

      return {
        key,
        name: data.name,
        color: data.color || theme.hex,
        theme,
        count: stations.length,
        lengthKm,
        startStation: stations[0]?.name || '',
        endStation: stations[stations.length - 1]?.name || ''
      };
    });
  }, []);

  // Full Station Catalog
  const fullCatalog = useMemo(() => {
    const list = [];
    Object.entries(METRO_LINES_GEO).forEach(([lineKey, lineData]) => {
      const stations = lineData.stations || [];
      const theme = LINE_THEMES[lineKey] || LINE_THEMES.line1;

      stations.forEach((st, idx) => {
        const distanceKm = userLocation
          ? calculateDistanceKm(userLocation.lat, userLocation.lng, st.lat, st.lng)
          : null;

        list.push({
          ...st,
          stopNumber: idx + 1,
          indexInLine: idx,
          prevStationId: idx > 0 ? stations[idx - 1].id : null,
          prevStationName: idx > 0 ? stations[idx - 1].name : null,
          nextStationId: idx < stations.length - 1 ? stations[idx + 1].id : null,
          nextStationName: idx < stations.length - 1 ? stations[idx + 1].name : null,
          landmarks: st.landmarks || [],
          busConnections: st.busConnections || [],
          lineKey,
          lineName: lineData.name,
          lineColor: lineData.color || theme.hex,
          theme,
          isInterchange: Boolean(st.interchange && st.interchange.length > 1),
          isUnderground: (st.type || '').toLowerCase().includes('underground'),
          parkingData: getParkingForStation(st.name, st.id),
          distanceKm
        });
      });
    });
    return list;
  }, [getParkingForStation, userLocation]);

  // Stations filtered by selected corridor & attribute
  const activeStations = useMemo(() => {
    let list =
      selectedLine === 'all'
        ? fullCatalog
        : fullCatalog.filter(st => st.lineKey === selectedLine);

    if (attributeFilter === 'parking') {
      list = list.filter(st => st.parking);
    } else if (attributeFilter === 'interchange') {
      list = list.filter(st => st.isInterchange);
    } else if (attributeFilter === 'underground') {
      list = list.filter(st => st.isUnderground);
    }

    if (userLocation && selectedLine === 'all') {
      return [...list].sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity));
    }
    return list;
  }, [fullCatalog, selectedLine, attributeFilter, userLocation]);

  const directoryStations = useMemo(() => {
    if (!searchQuery.trim()) return activeStations;
    const q = searchQuery.toLowerCase();
    return activeStations.filter(
      st =>
        st.name.toLowerCase().includes(q) ||
        st.lineName.toLowerCase().includes(q) ||
        st.landmarks.some(l => l.toLowerCase().includes(q)) ||
        st.busConnections.some(b => b.toLowerCase().includes(q))
    );
  }, [activeStations, searchQuery]);

  // Scope Telemetry
  const scopeStats = useMemo(() => {
    const scopeLines =
      selectedLine === 'all'
        ? lineEntries
        : lineEntries.filter(l => l.key === selectedLine);
    const scopeStations =
      selectedLine === 'all'
        ? fullCatalog
        : fullCatalog.filter(st => st.lineKey === selectedLine);

    const lengthKm = scopeLines.reduce((sum, l) => sum + l.lengthKm, 0);
    const parkedTotal =
      selectedLine === 'all' && parkingSummary?.totalVehicles
        ? parkingSummary.totalVehicles
        : scopeStations.reduce((sum, st) => sum + (st.parkingData?.total || 0), 0);

    return {
      stationCount: scopeStations.length,
      lengthKm,
      parkedTotal,
      activeLineMeta: selectedLine === 'all' ? null : scopeLines[0] || null
    };
  }, [lineEntries, selectedLine, fullCatalog, parkingSummary]);

  const nearestStation = useMemo(() => {
    if (!userLocation || fullCatalog.length === 0) return null;
    return [...fullCatalog].sort(
      (a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity)
    )[0];
  }, [userLocation, fullCatalog]);

  const selectedStation = useMemo(() => {
    if (!selectedStationId) return null;
    return fullCatalog.find(st => st.id === selectedStationId) || null;
  }, [fullCatalog, selectedStationId]);

  const originStation = useMemo(() => {
    if (!originId) return null;
    return fullCatalog.find(st => st.id === originId) || null;
  }, [fullCatalog, originId]);

  const destStation = useMemo(() => {
    if (!destId) return null;
    return fullCatalog.find(st => st.id === destId) || null;
  }, [fullCatalog, destId]);

  const stationPickerStations = useMemo(() => {
    let list = fullCatalog;
    if (stationPickerLineFilter !== 'all') {
      list = list.filter(st => st.lineKey === stationPickerLineFilter);
    }
    if (stationPickerSearch.trim()) {
      const q = stationPickerSearch.toLowerCase().trim();
      list = list.filter(
        st =>
          st.name.toLowerCase().includes(q) ||
          st.lineName.toLowerCase().includes(q) ||
          (st.landmarks && st.landmarks.some(l => l.toLowerCase().includes(q)))
      );
    }
    return list;
  }, [fullCatalog, stationPickerLineFilter, stationPickerSearch]);

  // Trip Planner Logic
  const plannedTrip = useMemo(() => {
    if (!originId || !destId || originId === destId) return null;
    const origin = fullCatalog.find(s => s.id === originId);
    const dest = fullCatalog.find(s => s.id === destId);
    if (!origin || !dest) return null;

    const sliceLine = (lineKey, idxA, idxB) => {
      const lineStations = fullCatalog.filter(s => s.lineKey === lineKey);
      if (idxA <= idxB) return lineStations.slice(idxA, idxB + 1);
      return lineStations.slice(idxB, idxA + 1).reverse();
    };

    const computeLegKm = (stops) => {
      let km = 0;
      for (let i = 1; i < stops.length; i++) {
        km += calculateDistanceKm(
          stops[i - 1].lat,
          stops[i - 1].lng,
          stops[i].lat,
          stops[i].lng
        );
      }
      return km;
    };

    if (origin.lineKey === dest.lineKey) {
      const stops = sliceLine(origin.lineKey, origin.indexInLine, dest.indexInLine);
      const distanceKm = computeLegKm(stops);
      const stopCount = Math.max(1, stops.length - 1);
      const estMins = Math.max(3, Math.round(stopCount * 2.1 + 2));

      return {
        origin,
        dest,
        isDirect: true,
        transferStation: null,
        legs: [{ lineColor: origin.lineColor, stops }],
        stops,
        stopCount,
        distanceKm,
        estMins,
        estFare: estimateCmrlFare(distanceKm)
      };
    }

    const originLineStations = fullCatalog.filter(s => s.lineKey === origin.lineKey);
    const destLineStations = fullCatalog.filter(s => s.lineKey === dest.lineKey);

    let bestPair = null;
    let bestScore = Infinity;

    originLineStations.forEach(s1 => {
      destLineStations.forEach(s2 => {
        const sameName = normalizeName(s1.name) === normalizeName(s2.name);
        const gapKm = calculateDistanceKm(s1.lat, s1.lng, s2.lat, s2.lng);
        if (sameName || gapKm < 0.6) {
          const totalStops =
            Math.abs(origin.indexInLine - s1.indexInLine) +
            Math.abs(dest.indexInLine - s2.indexInLine);
          if (totalStops < bestScore) {
            bestScore = totalStops;
            bestPair = { s1, s2 };
          }
        }
      });
    });

    if (!bestPair) {
      const distanceKm = calculateDistanceKm(origin.lat, origin.lng, dest.lat, dest.lng);
      return {
        origin,
        dest,
        isDirect: false,
        transferStation: 'Interchange required',
        legs: [{ lineColor: '#1d4ed8', stops: [origin, dest] }],
        stops: [origin, dest],
        stopCount: null,
        distanceKm,
        estMins: Math.max(8, Math.round(distanceKm * 2.5 + 6)),
        estFare: estimateCmrlFare(distanceKm)
      };
    }

    const leg1 = sliceLine(origin.lineKey, origin.indexInLine, bestPair.s1.indexInLine);
    const leg2 = sliceLine(dest.lineKey, bestPair.s2.indexInLine, dest.indexInLine);
    const stops = [...leg1, ...leg2.slice(1)];
    const distanceKm = computeLegKm(leg1) + computeLegKm(leg2);
    const stopCount = Math.max(1, stops.length - 1);
    const estMins = Math.max(6, Math.round(stopCount * 2.1 + 6));

    return {
      origin,
      dest,
      isDirect: false,
      transferStation: bestPair.s1.name,
      legs: [
        { lineColor: origin.lineColor, stops: leg1 },
        { lineColor: dest.lineColor, stops: leg2 }
      ],
      stops,
      stopCount,
      distanceKm,
      estMins,
      estFare: estimateCmrlFare(distanceKm)
    };
  }, [originId, destId, fullCatalog]);

  // 1. Initialize Leaflet Map once + clean unmount
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: CHENNAI_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapInstanceRef.current = map;
    layerGroupRef.current = L.layerGroup().addTo(map);
    routeLayerRef.current = L.layerGroup().addTo(map);
    trainLayerRef.current = L.layerGroup().addTo(map);

    const containerEl = mapContainerRef.current;
    containerEl?.classList.add('metro-map-gliding');
    const pauseGlide = () => containerEl?.classList.remove('metro-map-gliding');
    const resumeGlide = () => {
      requestAnimationFrame(() => containerEl?.classList.add('metro-map-gliding'));
    };
    map.on('zoomstart viewreset', pauseGlide);
    map.on('zoomend', resumeGlide);

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
      map.setView(CHENNAI_CENTER, DEFAULT_ZOOM, { animate: false });
    }, 150);

    return () => {
      clearTimeout(resizeTimer);
      map.off('zoomstart viewreset', pauseGlide);
      map.off('zoomend', resumeGlide);
      map.remove();
      mapInstanceRef.current = null;
      layerGroupRef.current = null;
      routeLayerRef.current = null;
      trainLayerRef.current = null;
      trainMarkersMapRef.current.clear();
      trainAnglesRef.current.clear();
      tileLayerRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

  // 2. Switch Tile Layer
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const tileMeta = MAP_TILES[activeTile] || MAP_TILES.cartoLight;
    const options = {
      maxZoom: 19,
      attribution: tileMeta.attribution
    };
    if (tileMeta.subdomains) {
      options.subdomains = tileMeta.subdomains;
    }

    tileLayerRef.current = L.tileLayer(tileMeta.url, options).addTo(map);
  }, [activeTile]);

  // 3. Render Corridors & Station Markers (All 3 lines permanently visible)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Permanently render all 3 corridors (Blue, Green, Yellow) with multi-layered glow + animated flow
    const TRACK_COLORS = {
      line1: '#1d4ed8',
      line2: '#059669',
      line4: '#f59e0b'
    };

    Object.entries(METRO_LINES_GEO).forEach(([lineKey, lineData]) => {
      const isFocused = selectedLine === 'all' || selectedLine === lineKey;
      const trackCoords = lineData.routeTrack && lineData.routeTrack.length >= 2
        ? lineData.routeTrack
        : (lineData.stations || []).map(s => [s.lat, s.lng]);
      if (trackCoords.length < 2) return;

      const vividColor = TRACK_COLORS[lineKey] || lineData.color;

      // Soft outer glow halo
      L.polyline(trackCoords, {
        color: vividColor,
        weight: isFocused ? 13 : 5,
        opacity: plannedTrip ? 0.08 : (isFocused ? 0.2 : 0.08),
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(layerGroup);

      // Outer white casing
      L.polyline(trackCoords, {
        color: '#ffffff',
        weight: isFocused ? 8.5 : 4,
        opacity: isFocused ? 0.96 : 0.45,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(layerGroup);

      // Core colored metro polyline
      L.polyline(trackCoords, {
        color: vividColor,
        weight: isFocused ? 5 : 2.4,
        opacity: plannedTrip ? (isFocused ? 0.3 : 0.15) : (isFocused ? 0.98 : 0.45),
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(layerGroup);

      // Animated transit pulse flow along focused tracks
      if (isFocused && !plannedTrip) {
        L.polyline(trackCoords, {
          color: '#ffffff',
          weight: 2.5,
          opacity: 0.65,
          lineCap: 'round',
          lineJoin: 'round',
          className: 'metro-track-flow'
        }).addTo(layerGroup);
      }
    });

    // 2. Render Station Markers (All stations remain visible; focused corridor is highlighted)
    fullCatalog.forEach(st => {
      const isFocused = selectedLine === 'all' || selectedLine === st.lineKey;

      // Filter by attribute if selected by user
      if (attributeFilter === 'parking' && !st.parking) return;
      if (attributeFilter === 'interchange' && !st.isInterchange) return;
      if (attributeFilter === 'underground' && !st.isUnderground) return;

      const isSelected = selectedStationId === st.id;
      const size = isSelected ? 22 : st.isInterchange ? 16 : isFocused ? 13 : 9;
      const opacity = isSelected ? 1 : isFocused ? 1 : 0.55;

      const markerHtml = `
        <div class="relative flex items-center justify-center cursor-pointer transition-transform duration-200" style="width:${size}px;height:${size}px;opacity:${opacity};">
          ${
            isSelected
              ? `<span class="absolute -inset-2.5 rounded-full animate-ping opacity-35" style="background-color:${st.lineColor}"></span>`
              : ''
          }
          <span
            class="w-full h-full rounded-full border-2 border-white shadow-md flex items-center justify-center transition-transform hover:scale-125"
            style="background-color:${st.isInterchange ? '#0f172a' : st.lineColor}; ${
              isSelected ? `box-shadow:0 0 0 3px ${st.lineColor};` : ''
            }"
          >
            <span class="rounded-full bg-white" style="width:${st.isInterchange ? 5 : isFocused ? 4 : 3}px;height:${st.isInterchange ? 5 : isFocused ? 4 : 3}px;"></span>
          </span>
        </div>
      `;

      const marker = L.marker([st.lat, st.lng], {
        icon: L.divIcon({
          className: 'custom-metro-pin',
          html: markerHtml,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2]
        }),
        zIndexOffset: isSelected ? 1000 : st.isInterchange ? 500 : isFocused ? 200 : 0
      });

      marker.on('click', () => {
        setSelectedStationId(st.id);
        if (selectedLine !== 'all' && selectedLine !== st.lineKey) {
          setSelectedLine(st.lineKey);
        }
        setSidebarMode('directory');
        map.flyTo([st.lat, st.lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
      });

      const parkingHtml = st.parkingData
        ? `<div class="text-xs font-medium mt-0.5 tabular-nums" style="color:#047857">${
            st.parkingData.availableSlots !== null
              ? `${st.parkingData.availableSlots.toLocaleString('en-IN')} slots free`
              : `${st.parkingData.total.toLocaleString('en-IN')} parked`
          }</div>`
        : '';

      if (showLabels) {
        const isEven = (st.indexInLine ?? 0) % 2 === 0;
        marker.bindTooltip(
          `<span class="font-semibold text-[10.5px] text-slate-900 whitespace-nowrap">${st.name}</span>`,
          {
            permanent: true,
            direction: isEven ? 'right' : 'left',
            offset: isEven ? [8, 0] : [-8, 0],
            opacity: 0.92
          }
        );
      } else {
        marker.bindTooltip(
          `<div class="font-semibold text-xs text-slate-900 leading-snug">${st.name}</div>
           <div class="text-[11px] font-medium" style="color:${st.lineColor}">${st.lineName} · ${st.isUnderground ? 'Underground' : 'Elevated'}</div>${parkingHtml}`,
          { direction: 'top', offset: [0, -8], opacity: 0.98 }
        );
      }

      marker.addTo(layerGroup);
    });
  }, [fullCatalog, selectedLine, selectedStationId, showLabels, plannedTrip, attributeFilter]);

  // 3b. Live train markers: round line-coloured badge + heading chevron + motion trail,
  // gliding linearly between schedule ticks. Marker instances are reused (never re-created)
  // so Leaflet's transform transition produces continuous movement.
  useEffect(() => {
    const trainLayer = trainLayerRef.current;
    const map = mapInstanceRef.current;
    const markersMap = trainMarkersMapRef.current;
    const anglesMap = trainAnglesRef.current;
    if (!trainLayer || !map) return;

    if (!showEstimatedTrains || plannedTrip) {
      trainLayer.clearLayers();
      markersMap.clear();
      anglesMap.clear();
      return;
    }

    const buildTooltipHtml = (tr) => {
      const motionLabel = tr.isDwelling
        ? 'Stopped at station (40s dwell)'
        : `${tr.previousStation} → ${tr.nextStation} (Est. ~${tr.estimatedMinutesToNext}m${tr.speedKmh ? ` · ~${tr.speedKmh} km/h` : ''})`;
      return `<div class="text-xs font-bold text-slate-900">${tr.corridorName} · ${tr.directionLabel}</div>
       <div class="text-[11px] text-slate-600">${motionLabel}</div>
       <div class="text-[10px] font-semibold text-blue-600 mt-0.5">${TRACKING_META.badgeLabel}${tr.isSpeedRestricted ? ' · 40 km/h cap' : ''}${tr.isShortLoop ? ' · Short-Loop' : ''}</div>`;
    };

    const activeIds = new Set();

    liveTracking.trains.forEach(tr => {
      activeIds.add(tr.id);
      const isSelected = activeSelectedTrain?.id === tr.id;
      const targetAngle = Math.round(tr.bearingDeg || 0);
      const angle = unwrapAngle(anglesMap.get(tr.id), targetAngle);
      anglesMap.set(tr.id, angle);

      const existing = markersMap.get(tr.id);

      if (existing) {
        existing.setLatLng([tr.lat, tr.lng]);
        existing.setZIndexOffset(isSelected ? 1200 : 750);
        existing.setTooltipContent(buildTooltipHtml(tr));

        const el = existing.getElement();
        if (el) {
          el.classList.toggle('mt-selected', isSelected);
          const rotor = el.querySelector('.mt-rotor');
          if (rotor) rotor.style.transform = `rotate(${angle}deg)`;
        }
      } else {
        const marker = L.marker([tr.lat, tr.lng], {
          icon: L.divIcon({
            className: `custom-estimated-train-pin${isSelected ? ' mt-selected' : ''}`,
            html: buildTrainIconHtml(tr.color, angle),
            iconSize: [44, 44],
            iconAnchor: [22, 22]
          }),
          zIndexOffset: isSelected ? 1200 : 750,
          keyboard: false
        });

        marker.on('click', () => {
          setSelectedTrain(tr);
          setSelectedStationId(null);
        });

        marker.bindTooltip(buildTooltipHtml(tr), {
          direction: 'top',
          offset: [0, -16],
          opacity: 0.96
        });

        marker.addTo(trainLayer);

        // Enable the glide transition only after the first position is painted,
        // otherwise a new marker would slide in from the top-left corner.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            marker.getElement()?.classList.add('mt-ready');
          });
        });

        markersMap.set(tr.id, marker);
      }
    });

    // Remove finished trains cleanly
    for (const [id, marker] of markersMap.entries()) {
      if (!activeIds.has(id)) {
        trainLayer.removeLayer(marker);
        markersMap.delete(id);
        anglesMap.delete(id);
      }
    }
  }, [liveTracking, showEstimatedTrains, plannedTrip, activeSelectedTrain?.id]);

  // 4. Smart Camera Framing on Corridor Change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || plannedTrip) return;

    map.invalidateSize();

    if (selectedLine === 'all') {
      try {
        const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
        map.flyTo([13.065, 80.215], isSmallScreen ? 11 : 11.5, { duration: 0.6 });
      } catch (err) {
        console.warn('Error framing full metro network:', err);
      }
      return;
    }

    const lineStations = fullCatalog
      .filter(st => st.lineKey === selectedLine && Number.isFinite(Number(st.lat)) && Number.isFinite(Number(st.lng)))
      .map(s => [Number(s.lat), Number(s.lng)]);

    if (lineStations.length >= 2) {
      try {
        const bounds = L.latLngBounds(lineStations);
        map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13, animate: true });
      } catch (err) {
        console.warn('Error fitting corridor bounds:', err);
      }
    } else if (lineStations.length === 1) {
      try {
        map.flyTo(lineStations[0], 14, { duration: 0.6 });
      } catch (err) {
        console.warn('Error flying to station coordinate:', err);
      }
    }
  }, [selectedLine, fullCatalog, plannedTrip]);

  // 5. Render Planned Trip Route Highlight
  useEffect(() => {
    const map = mapInstanceRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !routeLayer) return;

    routeLayer.clearLayers();
    if (!plannedTrip || !plannedTrip.stops || plannedTrip.stops.length < 2) return;

    if (Array.isArray(plannedTrip.legs)) {
      plannedTrip.legs.forEach(leg => {
        const coords = (leg.stops || [])
          .filter(s => s && Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)))
          .map(s => [Number(s.lat), Number(s.lng)]);

        if (coords.length >= 2) {
          L.polyline(coords, {
            color: '#ffffff',
            weight: 9,
            opacity: 0.95,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(routeLayer);

          L.polyline(coords, {
            color: leg.lineColor || '#2563eb',
            weight: 5.5,
            opacity: 1,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(routeLayer);
        }
      });
    }

    const allCoords = (plannedTrip.stops || [])
      .filter(s => s && Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)))
      .map(s => [Number(s.lat), Number(s.lng)]);

    if (allCoords.length >= 2) {
      try {
        map.fitBounds(L.latLngBounds(allCoords), { padding: [55, 55], maxZoom: 14 });
      } catch (err) {
        console.warn('Could not fitBounds on planned trip:', err);
      }
    } else if (allCoords.length === 1) {
      try {
        map.flyTo(allCoords[0], 14, { duration: 0.6 });
      } catch (err) {
        console.warn('Could not flyTo planned trip coordinate:', err);
      }
    }
  }, [plannedTrip]);

  const handleCorridorSelect = (lineKey) => {
    setSelectedLine(lineKey);
    setSelectedStationId(null);
    setSidebarMode('directory');
  };

  const handleSelectStation = (station) => {
    if (!station) return;
    setSelectedStationId(station.id);
    setSidebarMode('directory');
    setMobileView('map');
    if (mapInstanceRef.current && Number.isFinite(Number(station.lat)) && Number.isFinite(Number(station.lng))) {
      try {
        mapInstanceRef.current.flyTo([Number(station.lat), Number(station.lng)], 15, { duration: 0.65 });
      } catch (err) {
        console.warn('Error flying to station:', err);
      }
    }
  };

  const handleResetView = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (selectedLine === 'all') {
      try {
        map.flyTo(CHENNAI_CENTER, DEFAULT_ZOOM, { duration: 0.6 });
      } catch (err) {
        console.warn('Error resetting to CHENNAI_CENTER:', err);
      }
      return;
    }
    const validStations = activeStations
      .filter(s => Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lng)))
      .map(s => [Number(s.lat), Number(s.lng)]);

    if (validStations.length >= 2) {
      try {
        const bounds = L.latLngBounds(validStations);
        map.fitBounds(bounds, { padding: [48, 48], maxZoom: 13 });
      } catch (err) {
        console.warn('Error fitting active station bounds:', err);
      }
    } else if (validStations.length === 1) {
      try {
        map.flyTo(validStations[0], 14, { duration: 0.6 });
      } catch (err) {
        console.warn('Error flying to active station:', err);
      }
    }
  };

  const handleLocateUser = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by this browser.');
      return;
    }

    setIsLocating(true);
    setGeoError('');

    navigator.geolocation.getCurrentPosition(
      pos => {
        setIsLocating(false);
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        const map = mapInstanceRef.current;
        if (map) {
          if (userMarkerRef.current) {
            map.removeLayer(userMarkerRef.current);
          }

          userMarkerRef.current = L.marker([latitude, longitude], {
            icon: L.divIcon({
              className: 'user-pos-marker',
              html: `
                <div class="relative flex items-center justify-center w-4 h-4">
                  <span class="absolute -inset-2 rounded-full bg-blue-500/30 animate-ping"></span>
                  <span class="w-3.5 h-3.5 rounded-full bg-blue-600 border-2 border-white shadow-md"></span>
                </div>
              `,
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            }),
            zIndexOffset: 1200
          }).addTo(map);

          let minDist = Infinity;
          let closest = null;
          fullCatalog.forEach(st => {
            const d = calculateDistanceKm(latitude, longitude, st.lat, st.lng);
            if (d < minDist) {
              minDist = d;
              closest = st;
            }
          });

          if (closest) {
            setSelectedLine(closest.lineKey);
            setSelectedStationId(closest.id);
            setSidebarMode('directory');
            map.flyTo([closest.lat, closest.lng], 14, { duration: 0.85 });
          } else {
            map.flyTo([latitude, longitude], 14, { duration: 0.85 });
          }
        }
      },
      err => {
        setIsLocating(false);
        setGeoError(`Location unavailable: ${err.message}`);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handlePlanFromStation = (stationId) => {
    setOriginId(stationId);
    setDestId('');
    setSelectedStationId(null);
    setSelectedLine('all');
    setSidebarMode('planner');
    setMobileView('planner');
  };

  const isSingleLineMode =
    selectedLine !== 'all' && !searchQuery.trim() && attributeFilter === 'all';

  return (
    <div className="space-y-3 text-slate-900">
      {/* Live train marker styles (self-contained) */}
      <style>{TRAIN_MARKER_CSS}</style>

      {/* Geolocation Error */}
      {geoError && (
        <div className="px-4 py-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-[13px] flex items-center justify-between">
          <span>{geoError}</span>
          <button
            onClick={() => setGeoError('')}
            aria-label="Dismiss error"
            className="p-0.5 text-rose-600 hover:text-rose-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Nearest Station Banner */}
      {nearestStation && (
        <div className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-[13px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full ring-2 ring-white/25 flex-shrink-0"
              style={{ backgroundColor: nearestStation.lineColor }}
            />
            <div className="truncate">
              <span className="text-slate-400">Nearest station: </span>
              <button
                onClick={() => {
                  setSelectedLine(nearestStation.lineKey);
                  handleSelectStation(nearestStation);
                }}
                className="font-semibold text-white hover:underline"
              >
                {nearestStation.name}
              </button>
              <span className="text-slate-300 ml-2 tabular-nums">
                {formatDistance(nearestStation.distanceKm)} · ~
                {Math.max(1, Math.ceil(nearestStation.distanceKm * 12))} min walk
              </span>
            </div>
          </div>

          <a
            href={getGoogleMapsDirectionsUrl(nearestStation)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white text-slate-900 font-medium text-xs hover:bg-slate-100 transition-colors self-start sm:self-auto flex-shrink-0"
          >
            <Navigation className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Directions</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        </div>
      )}

      {/* Mobile Network Hero Banner */}
      <section className="lg:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-4 text-white shadow-[0_12px_30px_rgba(14,52,112,0.24)]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Chennai Metro GIS
            </span>
            <h2 className="mt-0.5 text-lg font-bold tracking-tight text-white">
              {scopeStats.activeLineMeta ? scopeStats.activeLineMeta.theme.fullName : 'All 3 Corridors'} · {scopeStats.stationCount} Stations
            </h2>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold tabular-nums">
            {scopeStats.lengthKm.toFixed(1)} km
          </span>
        </div>
      </section>

      {/* Unified Modern GIS Workspace Frame */}
      <div className="lg:!mt-0 bg-white rounded-2xl sm:rounded-xl border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.06)] sm:shadow-sm ring-1 ring-slate-900/[0.03] overflow-hidden flex flex-col">
        {/* Integrated Top Command Bar */}
        <div className="px-3 sm:px-4 py-2.5 border-b border-slate-200/90 bg-slate-50/70 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 sm:gap-3">
          {/* Segmented Corridor Switcher */}
          <div className="grid grid-cols-4 sm:inline-flex sm:flex-wrap items-center gap-1 bg-slate-200/60 p-1 rounded-xl sm:rounded-lg w-full sm:w-auto">
            <button
              onClick={() => handleCorridorSelect('all')}
              className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition-all ${
                selectedLine === 'all'
                  ? 'bg-slate-900 text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
              }`}
            >
              <span className="sm:hidden">All</span>
              <span className="hidden sm:inline">All Lines</span>
              <span
                className={`text-[10px] sm:text-xs tabular-nums ${
                  selectedLine === 'all' ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                {fullCatalog.length}
              </span>
            </button>

            {lineEntries.map(line => {
              const isActive = selectedLine === line.key;
              return (
                <button
                  key={line.key}
                  onClick={() => handleCorridorSelect(line.key)}
                  className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-medium transition-all ${
                    isActive
                      ? line.theme.activeBtn + ' font-semibold'
                      : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                      isActive ? 'bg-white' : line.theme.dot
                    }`}
                  />
                  <span className="sm:hidden">{line.theme.shortName}</span>
                  <span className="hidden sm:inline">{line.theme.fullName}</span>
                  <span
                    className={`text-[10px] sm:text-xs tabular-nums ${
                      isActive ? 'text-white/80' : 'text-slate-400'
                    }`}
                  >
                    {line.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
            <button
              onClick={() => {
                setSelectedStationId(null);
                const nextMode = sidebarMode === 'planner' ? 'directory' : 'planner';
                setSidebarMode(nextMode);
                setMobileView(nextMode);
              }}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg text-xs sm:text-[13px] font-semibold sm:font-medium border transition-all ${
                sidebarMode === 'planner'
                  ? 'bg-emerald-600 sm:bg-slate-900 text-white border-emerald-600 sm:border-slate-900 shadow-xs'
                  : 'bg-emerald-600 text-white border-emerald-600 sm:bg-white sm:text-slate-700 sm:border-slate-200 hover:sm:border-slate-300 hover:sm:bg-slate-50 shadow-2xs'
              }`}
            >
              <Route className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.75]" />
              <span>Trip Planner</span>
            </button>

            <button
              onClick={handleLocateUser}
              disabled={isLocating}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg border border-blue-600 sm:border-slate-200 bg-blue-600 sm:bg-white text-white sm:text-slate-800 hover:sm:border-slate-300 hover:sm:bg-slate-50 text-xs sm:text-[13px] font-semibold sm:font-medium shadow-2xs transition-all disabled:opacity-60"
            >
              <LocateFixed
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.75] text-white sm:text-blue-600 ${
                  isLocating ? 'animate-spin' : ''
                }`}
              />
              <span>{isLocating ? 'Locating...' : 'Nearest Station'}</span>
            </button>
          </div>
        </div>

        {/* Mobile View Mode Switcher (Visible only on mobile / tablet < lg) */}
        <div className="grid grid-cols-3 lg:hidden bg-slate-100/90 p-1.5 gap-1 border-b border-slate-200/90 text-xs w-full">
          <button
            onClick={() => setMobileView('map')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl font-semibold transition-all ${
              mobileView === 'map'
                ? 'bg-white text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Map View</span>
          </button>
          <button
            onClick={() => {
              setSidebarMode('directory');
              setMobileView('directory');
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl font-semibold transition-all ${
              mobileView === 'directory'
                ? 'bg-white text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrainFront className="w-3.5 h-3.5 text-slate-700" />
            <span>Stations</span>
          </button>
          <button
            onClick={() => {
              setSidebarMode('planner');
              setMobileView('planner');
            }}
            className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl font-semibold transition-all ${
              mobileView === 'planner'
                ? 'bg-white text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Route className="w-3.5 h-3.5 text-emerald-600" />
            <span>Planner</span>
          </button>
        </div>

        {/* Main Split-Pane Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[calc(100vh-225px)] lg:min-h-[440px] lg:max-h-[680px]">
          {/* Left Pane (Sidebar) */}
          <aside className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200/90 flex flex-col h-[520px] lg:h-full min-h-0 bg-white ${
            mobileView === 'map' ? 'hidden lg:flex' : 'flex'
          }`}>
            {selectedStation ? (
              /* === STATION INSPECTOR === */
              <div className="flex flex-col h-full min-h-0">
                <div
                  className="h-1 w-full flex-shrink-0"
                  style={{ backgroundColor: selectedStation.lineColor }}
                />

                <div className="px-4 py-2.5 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/50 flex-shrink-0">
                  <button
                    onClick={() => setSelectedStationId(null)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 hover:text-slate-950 transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
                    <span>
                      {selectedLine === 'all'
                        ? 'All stations'
                        : scopeStats.activeLineMeta?.theme.fullName}
                    </span>
                  </button>
                  <button
                    onClick={() => setSelectedStationId(null)}
                    aria-label="Close station details"
                    className="p-1 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className={`flex-1 overflow-y-auto p-5 space-y-5 ${THIN_SCROLLBAR}`}>
                  {/* Station Header */}
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs mb-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-medium ${selectedStation.theme.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${selectedStation.theme.dot}`} />
                        {selectedStation.lineName}
                      </span>

                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium capitalize">
                        {selectedStation.type}
                      </span>

                      {selectedStation.isInterchange && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white font-medium">
                          Interchange
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-slate-950 tracking-[-0.015em] leading-snug">
                      {selectedStation.name}
                    </h3>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 tabular-nums">
                      <span>Stop #{selectedStation.stopNumber}</span>
                      <span>·</span>
                      <span>
                        {selectedStation.lat.toFixed(4)}° N, {selectedStation.lng.toFixed(4)}° E
                      </span>
                      {selectedStation.distanceKm !== null && (
                        <>
                          <span>·</span>
                          <span className="text-blue-600 font-medium">
                            {formatDistance(selectedStation.distanceKm)} away
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Upcoming Schedule-Based Trains at Selected Station */}
                  {(() => {
                    const stSchedules = getStationUpcomingEstimates(
                      selectedStation.name,
                      selectedStation.lineKey,
                      scheduleDayType,
                      new Date(trackingTick)
                    );
                    if (!stSchedules.corridors.length) return null;
                    return (
                      <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200/80 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            Next Trains (Est.)
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-blue-700 border border-blue-200">
                            {TRACKING_META.badgeLabel}
                          </span>
                        </div>
                        {stSchedules.corridors.map(c => (
                          <div key={c.corridorKey} className="bg-white rounded-lg border border-slate-200/80 p-2.5 space-y-1.5 text-[11px]">
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                                <span className={`w-2 h-2 rounded-full ${c.dotClass}`} />
                                {c.corridorName}
                              </span>
                              <span className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-bold border ${c.status.badgeClass}`}>
                                {c.status.phase}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 tabular-nums">
                              <div className="bg-slate-50 rounded p-1.5">
                                <div className="text-[9.5px] text-slate-500 truncate">{c.dirALabel}</div>
                                <div className="font-bold text-slate-900 mt-0.5">
                                  {c.upcomingDirA[0] ? `${c.upcomingDirA[0].time12} (~${c.upcomingDirA[0].inMinutes}m)` : 'Closed'}
                                </div>
                              </div>
                              <div className="bg-slate-50 rounded p-1.5">
                                <div className="text-[9.5px] text-slate-500 truncate">{c.dirBLabel}</div>
                                <div className="font-bold text-slate-900 mt-0.5">
                                  {c.upcomingDirB[0] ? `${c.upcomingDirB[0].time12} (~${c.upcomingDirB[0].inMinutes}m)` : 'Closed'}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}

                  {/* Corridor Stop Stepper */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      disabled={!selectedStation.prevStationId}
                      onClick={() =>
                        handleSelectStation(
                          fullCatalog.find(s => s.id === selectedStation.prevStationId)
                        )
                      }
                      className="group p-2.5 rounded-lg border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50 text-left disabled:opacity-40 disabled:pointer-events-none transition-all"
                    >
                      <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                        <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                        <span>Previous</span>
                      </div>
                      <div className="font-medium text-slate-900 truncate mt-0.5">
                        {selectedStation.prevStationName || 'Terminus'}
                      </div>
                    </button>

                    <button
                      disabled={!selectedStation.nextStationId}
                      onClick={() =>
                        handleSelectStation(
                          fullCatalog.find(s => s.id === selectedStation.nextStationId)
                        )
                      }
                      className="group p-2.5 rounded-lg border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50 text-right disabled:opacity-40 disabled:pointer-events-none transition-all"
                    >
                      <div className="flex items-center justify-end gap-1 text-[11px] font-medium text-slate-400">
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                      <div className="font-medium text-slate-900 truncate mt-0.5">
                        {selectedStation.nextStationName || 'Terminus'}
                      </div>
                    </button>
                  </div>

                  {/* Primary Action Group */}
                  <div className="grid grid-cols-2 gap-2 text-[13px]">
                    <button
                      onClick={() => handlePlanFromStation(selectedStation.id)}
                      className="col-span-2 inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium shadow-2xs transition-colors"
                    >
                      <Route className="w-4 h-4 stroke-[1.75]" />
                      <span>Plan Metro Trip From Here</span>
                    </button>

                    <a
                      href={getGoogleMapsDirectionsUrl(selectedStation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 rounded-lg font-medium transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 stroke-[1.75] text-blue-600" />
                      <span>Directions</span>
                    </a>

                    <a
                      href={getGoogleStreetViewUrl(selectedStation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 rounded-lg font-medium transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 stroke-[1.75] text-slate-500" />
                      <span>Street View</span>
                    </a>
                  </div>

                  {/* Station Parking Card */}
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between text-[13px] mb-3">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                        <Car className="w-4 h-4 stroke-[1.75] text-slate-500" />
                        <span>Station Parking</span>
                      </span>
                      {selectedStation.parkingData ? (
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${selectedStation.parkingData.statusPill}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${selectedStation.parkingData.statusDot}`}
                          />
                          {selectedStation.parkingData.demandLabel}
                        </span>
                      ) : selectedStation.parking ? (
                        <span className="text-xs font-medium text-emerald-700">Lot Active</span>
                      ) : (
                        <span className="text-xs text-slate-400">No lot</span>
                      )}
                    </div>

                    {selectedStation.parkingData ? (
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between tabular-nums">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-2xl font-semibold text-slate-950 tracking-tight">
                              {selectedStation.parkingData.total.toLocaleString('en-IN')}
                            </span>
                            <span className="text-xs text-slate-500">
                              {selectedStation.parkingData.totalCapacity !== null
                                ? `/ ${selectedStation.parkingData.totalCapacity.toLocaleString('en-IN')} slots`
                                : 'parked'}
                            </span>
                          </div>
                          {selectedStation.parkingData.availableSlots !== null && (
                            <span className="text-[13px] font-semibold text-emerald-700">
                              {selectedStation.parkingData.availableSlots.toLocaleString('en-IN')} free
                            </span>
                          )}
                        </div>

                        {selectedStation.parkingData.utilizationPct !== null && (
                          <div className="w-full h-1.5 bg-slate-200/90 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                selectedStation.parkingData.utilizationPct >= 85
                                  ? 'bg-rose-500'
                                  : selectedStation.parkingData.utilizationPct >= 60
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500'
                              }`}
                              style={{ width: `${selectedStation.parkingData.utilizationPct}%` }}
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-3 gap-2 pt-0.5 text-xs tabular-nums">
                          <div className="bg-white rounded-lg border border-slate-200/80 px-2.5 py-2">
                            <div className="flex items-center gap-1 text-slate-500">
                              <Bike className="w-3.5 h-3.5 stroke-[1.75] text-blue-600" />
                              <span>Bikes</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-950 mt-1">
                              {selectedStation.parkingData.bike.toLocaleString('en-IN')}
                            </div>
                          </div>
                          <div className="bg-white rounded-lg border border-slate-200/80 px-2.5 py-2">
                            <div className="flex items-center gap-1 text-slate-500">
                              <Car className="w-3.5 h-3.5 stroke-[1.75] text-violet-600" />
                              <span>Cars</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-950 mt-1">
                              {selectedStation.parkingData.car.toLocaleString('en-IN')}
                            </div>
                          </div>
                          <div className="bg-white rounded-lg border border-slate-200/80 px-2.5 py-2">
                            <div className="flex items-center gap-1 text-slate-500">
                              <BatteryCharging className="w-3.5 h-3.5 stroke-[1.75] text-emerald-600" />
                              <span>EV</span>
                            </div>
                            <div className="text-sm font-semibold text-slate-950 mt-1">
                              {(selectedStation.parkingData.ev || 0).toLocaleString('en-IN')}
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : selectedStation.parking ? (
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Park-and-ride lot available. Live bay counts are not reported for this stop.
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500">
                        No dedicated CMRL parking lot at this station.
                      </p>
                    )}
                  </div>

                  {/* Nearby Landmarks */}
                  {selectedStation.landmarks.length > 0 && (
                    <div>
                      <h4 className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-900 mb-2.5">
                        <MapPin className="w-4 h-4 stroke-[1.75] text-slate-400" />
                        <span>Nearby Landmarks</span>
                      </h4>
                      <div className="rounded-lg border border-slate-200/80 divide-y divide-slate-100">
                        {selectedStation.landmarks.map((l, idx) => (
                          <div
                            key={idx}
                            className="px-3 py-2 text-[13px] text-slate-700 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                            <span>{l}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bus Feeders */}
                  {selectedStation.busConnections.length > 0 && (
                    <div>
                      <h4 className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-900 mb-2.5">
                        <Bus className="w-4 h-4 stroke-[1.75] text-slate-400" />
                        <span>MTC Bus Connections</span>
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedStation.busConnections.map((b, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-50 text-slate-700 border border-slate-200/80 text-xs font-medium"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : sidebarMode === 'planner' ? (
              /* === TRIP PLANNER === */
              <div className="flex flex-col h-full min-h-0">
                <div className="px-4 py-3 border-b border-slate-200/80 bg-slate-50/50 flex items-center justify-between flex-shrink-0">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Route className="w-4 h-4 stroke-[1.75] text-blue-600" />
                    <span>Trip Planner</span>
                  </span>
                  <button
                    onClick={() => setSidebarMode('directory')}
                    className="text-[13px] font-medium text-slate-500 hover:text-slate-950 transition-colors"
                  >
                    Stations
                  </button>
                </div>

                <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${THIN_SCROLLBAR}`}>
                  <div className="space-y-2.5">
                    {/* Origin Station Custom Selector */}
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Origin (Boarding)
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setStationPickerTarget('origin');
                          setStationPickerSearch('');
                          setStationPickerLineFilter(originStation?.lineKey || 'all');
                        }}
                        className={`w-full text-left text-[13px] px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                          originStation
                            ? 'border-slate-300 bg-white text-slate-900 font-semibold shadow-2xs hover:border-slate-400'
                            : 'border-slate-200 bg-slate-50/70 text-slate-400 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {originStation ? (
                            <>
                              <span
                                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: originStation.lineColor }}
                              />
                              <span className="truncate">{originStation.name}</span>
                              <span
                                className="text-[10px] px-1.5 py-0.5 rounded-md font-medium text-white flex-shrink-0"
                                style={{ backgroundColor: originStation.lineColor }}
                              >
                                {originStation.theme.shortName}
                              </span>
                            </>
                          ) : (
                            <>
                              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              <span className="truncate">Select boarding station...</span>
                            </>
                          )}
                        </div>
                        <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      </button>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setOriginId(destId);
                          setDestId(originId);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <ArrowUpDown className="w-3.5 h-3.5 stroke-[1.75]" />
                        <span>Swap</span>
                      </button>
                    </div>

                    {/* Destination Station Custom Selector */}
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Destination
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setStationPickerTarget('dest');
                          setStationPickerSearch('');
                          setStationPickerLineFilter(destStation?.lineKey || 'all');
                        }}
                        className={`w-full text-left text-[13px] px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 ${
                          destStation
                            ? 'border-slate-300 bg-white text-slate-900 font-semibold shadow-2xs hover:border-slate-400'
                            : 'border-slate-200 bg-slate-50/70 text-slate-400 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {destStation ? (
                            <>
                              <span
                                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                style={{ backgroundColor: destStation.lineColor }}
                              />
                              <span className="truncate">{destStation.name}</span>
                              <span
                                className="text-[10px] px-1.5 py-0.5 rounded-md font-medium text-white flex-shrink-0"
                                style={{ backgroundColor: destStation.lineColor }}
                              >
                                {destStation.theme.shortName}
                              </span>
                            </>
                          ) : (
                            <>
                              <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              <span className="truncate">Select destination station...</span>
                            </>
                          )}
                        </div>
                        <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      </button>
                    </div>
                  </div>

                  {plannedTrip ? (
                    <div className="space-y-4 pt-3 border-t border-slate-200/80">
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/70">
                          <div className="text-[11px] text-slate-500">Time</div>
                          <div className="mt-0.5 text-sm font-semibold text-slate-950 tabular-nums">
                            {plannedTrip.estMins}m
                          </div>
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/70">
                          <div className="text-[11px] text-slate-500">Fare</div>
                          <div className="mt-0.5 text-sm font-semibold text-emerald-700 tabular-nums">
                            ₹{plannedTrip.estFare}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/70">
                          <div className="text-[11px] text-slate-500">Stops</div>
                          <div className="mt-0.5 text-sm font-semibold text-slate-950 tabular-nums">
                            {plannedTrip.stopCount ?? '—'}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-lg border border-slate-200/80 bg-slate-50/70">
                          <div className="text-[11px] text-slate-500">Dist</div>
                          <div className="mt-0.5 text-sm font-semibold text-slate-950 tabular-nums">
                            {plannedTrip.distanceKm.toFixed(1)}k
                          </div>
                        </div>
                      </div>

                      <div className="px-3 py-2.5 rounded-lg border border-slate-200/80 bg-slate-50/70 text-[13px] flex items-center justify-between">
                        <span className="text-slate-500">Transfer</span>
                        <span className="font-semibold text-slate-900">
                          {plannedTrip.isDirect
                            ? 'Direct train'
                            : `Change at ${plannedTrip.transferStation}`}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-2">
                          <span>Route Stops</span>
                          <button
                            onClick={() => {
                              setOriginId('');
                              setDestId('');
                            }}
                            className="text-rose-600 hover:text-rose-800"
                          >
                            Clear
                          </button>
                        </div>

                        <div className="space-y-0.5">
                          {plannedTrip.stops.map((st, idx) => (
                            <button
                              key={`${st.id}-${idx}`}
                              onClick={() => handleSelectStation(st)}
                              className="w-full text-left py-1.5 px-2.5 rounded-md hover:bg-slate-50 flex items-center gap-2.5 text-[13px] transition-colors"
                            >
                              <span
                                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                                  idx === 0 || idx === plannedTrip.stops.length - 1
                                    ? 'ring-2 ring-slate-900'
                                    : ''
                                }`}
                                style={{ backgroundColor: st.lineColor }}
                              />
                              <span
                                className={`truncate ${
                                  idx === 0 || idx === plannedTrip.stops.length - 1
                                    ? 'font-semibold text-slate-950'
                                    : 'text-slate-700'
                                }`}
                              >
                                {st.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 text-center text-[13px] text-slate-500 border border-dashed border-slate-200 rounded-xl space-y-2">
                      <Clock className="w-5 h-5 mx-auto text-slate-400 stroke-[1.75]" />
                      <div className="font-medium text-slate-700">Estimate your metro trip</div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Choose an origin and destination to see stops, transfer hub, duration, and indicative CMRL fare.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* === STATION DIRECTORY === */
              <div className="flex flex-col h-full min-h-0">
                {/* Focused Corridor Banner */}
                {scopeStats.activeLineMeta && (
                  <div className="px-4 py-3 border-b border-slate-200/80 bg-slate-50/70 flex items-center justify-between gap-2 flex-shrink-0">
                    <div className="min-w-0">
                      <div
                        className={`text-[13px] font-semibold flex items-center gap-2 ${scopeStats.activeLineMeta.theme.text}`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${scopeStats.activeLineMeta.theme.dot}`}
                        />
                        <span>{scopeStats.activeLineMeta.name}</span>
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">
                        {scopeStats.activeLineMeta.startStation} ↔{' '}
                        {scopeStats.activeLineMeta.endStation}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-slate-700 bg-white px-2 py-0.5 rounded-md border border-slate-200/80 tabular-nums flex-shrink-0">
                      {scopeStats.lengthKm.toFixed(1)} km
                    </span>
                  </div>
                )}

                {/* Search & Attribute Filters */}
                <div className="p-3.5 border-b border-slate-200/80 space-y-2.5 flex-shrink-0">
                  <div className="relative">
                    <Search className="w-4 h-4 stroke-[1.75] absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder={
                        scopeStats.activeLineMeta
                          ? `Search ${scopeStats.activeLineMeta.theme.fullName}...`
                          : 'Search station, landmark, or bus...'
                      }
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full text-[13px] pl-9 pr-8 py-2 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1">
                      {[
                        { id: 'all', label: 'All' },
                        { id: 'parking', label: 'Parking' },
                        { id: 'interchange', label: 'Interchange' },
                        { id: 'underground', label: 'Underground' }
                      ].map(f => (
                        <button
                          key={f.id}
                          onClick={() => setAttributeFilter(f.id)}
                          className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                            attributeFilter === f.id
                              ? 'bg-slate-900 text-white'
                              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {directoryStations.length}
                    </span>
                  </div>
                </div>

                {/* Station List */}
                <div className={`flex-1 overflow-y-auto divide-y divide-slate-100 ${THIN_SCROLLBAR}`}>
                  {directoryStations.length > 0 ? (
                    directoryStations.map((st, idx) => (
                      <button
                        key={st.id}
                        onClick={() => handleSelectStation(st)}
                        className="w-full text-left px-4 py-3 hover:bg-slate-50/90 transition-colors flex items-center justify-between gap-3 group"
                      >
                        {/* Left Visual: Corridor Rail or Clean Line Dot */}
                        {isSingleLineMode ? (
                          <div className="relative self-stretch flex flex-col items-center justify-center w-4 flex-shrink-0">
                            {idx > 0 && (
                              <span
                                className="absolute top-0 bottom-1/2 w-[3px]"
                                style={{ backgroundColor: st.lineColor }}
                              />
                            )}
                            {idx < directoryStations.length - 1 && (
                              <span
                                className="absolute top-1/2 bottom-0 w-[3px]"
                                style={{ backgroundColor: st.lineColor }}
                              />
                            )}
                            <span
                              className={`relative z-10 rounded-full border-2 bg-white ${
                                st.isInterchange
                                  ? 'w-3.5 h-3.5 ring-2 ring-slate-900'
                                  : 'w-2.5 h-2.5'
                              }`}
                              style={{ borderColor: st.lineColor }}
                            />
                          </div>
                        ) : (
                          <span
                            className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                              st.isInterchange ? 'ring-2 ring-offset-1 ring-slate-900' : ''
                            }`}
                            style={{ backgroundColor: st.lineColor }}
                          />
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-slate-900 truncate group-hover:text-blue-700 transition-colors">
                              {st.name}
                            </span>
                            {st.isInterchange && (
                              <span className="text-[11px] font-medium text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded flex-shrink-0">
                                Hub
                              </span>
                            )}
                          </div>

                          <div className="mt-0.5 text-xs text-slate-500 truncate">
                            {st.isUnderground ? 'Underground' : 'Elevated'}
                            {st.busConnections.length > 0
                              ? ` · ${st.busConnections.length} bus`
                              : ''}
                            {st.landmarks[0] ? ` · ${st.landmarks[0]}` : ''}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 flex-shrink-0 tabular-nums">
                          {st.distanceKm !== null && selectedLine === 'all' ? (
                            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20 text-xs font-medium">
                              {formatDistance(st.distanceKm)}
                            </span>
                          ) : st.parkingData ? (
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${st.parkingData.statusPill}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${st.parkingData.statusDot}`}
                              />
                              {st.parkingData.availableSlots !== null
                                ? `${st.parkingData.availableSlots.toLocaleString('en-IN')} free`
                                : `${st.parkingData.total.toLocaleString('en-IN')} parked`}
                            </span>
                          ) : st.parking ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-xs font-medium">
                              <Car className="w-3 h-3 stroke-[1.75]" />
                              <span>Lot</span>
                            </span>
                          ) : null}

                          <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-10 text-center text-[13px] text-slate-400 space-y-2">
                      <TrainFront className="w-5 h-5 mx-auto text-slate-300 stroke-[1.75]" />
                      <div>No stations match your filters.</div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </aside>

          {/* Right Pane: Map Viewport */}
          <div className={`lg:col-span-8 relative bg-slate-100 h-[380px] sm:h-[480px] lg:h-full border-t lg:border-t-0 border-slate-200/90 shadow-inner overflow-hidden ${mobileView !== 'map' ? 'hidden lg:block' : 'block'}`}>
            <div ref={mapContainerRef} className="w-full h-full z-0" />

            {/* Mobile Floating Station Quick-Card (Bottom Sheet on Map) */}
            {selectedStation && mobileView === 'map' && (
              <div className="lg:hidden absolute bottom-3 left-3 right-3 z-[500] bg-white/95 backdrop-blur-md rounded-xl p-3.5 shadow-xl border border-slate-200 animate-in slide-in-from-bottom-3 duration-200">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-0.5">
                      <span className={`w-2 h-2 rounded-full ${selectedStation.theme.dot}`} />
                      <span>{selectedStation.lineName}</span>
                      <span>·</span>
                      <span>Stop #{selectedStation.stopNumber}</span>
                      {selectedStation.distanceKm !== null && (
                        <>
                          <span>·</span>
                          <span className="text-blue-600 font-semibold">{formatDistance(selectedStation.distanceKm)}</span>
                        </>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-slate-950 truncate">
                      {selectedStation.name}
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedStationId(null)}
                    aria-label="Close"
                    className="p-1 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-100"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick metrics */}
                <div className="grid grid-cols-3 gap-2 my-2 text-center text-xs">
                  <div className="p-1.5 rounded bg-slate-50 border border-slate-150">
                    <div className="text-[10px] text-slate-400">Type</div>
                    <div className="font-semibold text-slate-800 capitalize truncate">{selectedStation.type}</div>
                  </div>
                  <div className="p-1.5 rounded bg-slate-50 border border-slate-150">
                    <div className="text-[10px] text-slate-400">Total Bays</div>
                    <div className="font-semibold text-slate-800 tabular-nums">
                      {selectedStation.parkingData?.totalCapacity != null
                        ? selectedStation.parkingData.totalCapacity.toLocaleString('en-IN')
                        : 'No Bays'}
                    </div>
                  </div>
                  <div className="p-1.5 rounded bg-emerald-50 border border-emerald-150">
                    <div className="text-[10px] text-emerald-600">Free Slots</div>
                    <div className="font-semibold text-emerald-700 tabular-nums">
                      {selectedStation.parkingData?.availableSlots != null
                        ? selectedStation.parkingData.availableSlots.toLocaleString('en-IN')
                        : '—'}
                    </div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="grid grid-cols-3 gap-1.5 mt-2.5 text-xs font-semibold">
                  <button
                    onClick={() => {
                      handlePlanFromStation(selectedStation.id);
                      setMobileView('planner');
                    }}
                    className="py-1.5 px-2 bg-slate-900 text-white rounded-lg flex items-center justify-center gap-1 shadow-xs active:scale-95 transition-transform"
                  >
                    <Route className="w-3.5 h-3.5" />
                    <span>Plan Trip</span>
                  </button>

                  <a
                    href={getGoogleMapsDirectionsUrl(selectedStation)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg flex items-center justify-center gap-1 border border-slate-200 active:scale-95 transition-transform"
                  >
                    <Navigation className="w-3.5 h-3.5 text-blue-600" />
                    <span>Directions</span>
                  </a>

                  <button
                    onClick={() => {
                      setSidebarMode('directory');
                      setMobileView('directory');
                    }}
                    className="py-1.5 px-2 bg-blue-50 text-blue-700 rounded-lg flex items-center justify-center gap-1 border border-blue-200 active:scale-95 transition-transform"
                  >
                    <span>Full Details</span>
                  </button>
                </div>
              </div>
            )}

            {/* Top-right map controls only (stats moved to the bottom-left panel so nothing collides) */}
            <div className="absolute top-3 right-3 z-[400] pointer-events-none">
              <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-1.5">
                <div className="inline-flex bg-white/92 backdrop-blur-md p-0.5 rounded-xl shadow-md ring-1 ring-slate-900/10 text-xs">
                  {Object.entries(MAP_TILES).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setActiveTile(key)}
                      className={`px-2.5 py-1.5 rounded-lg font-medium transition-colors ${
                        activeTile === key
                          ? 'bg-slate-900 text-white shadow-2xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowEstimatedTrains(prev => !prev)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl shadow-md ring-1 text-xs font-semibold transition-colors ${
                    showEstimatedTrains
                      ? 'bg-emerald-600 text-white ring-emerald-600'
                      : 'bg-white/92 backdrop-blur-md text-slate-700 ring-slate-900/10 hover:text-slate-950'
                  }`}
                  title="Toggle schedule-based estimated train markers"
                >
                  <TrainFront className="w-3.5 h-3.5 stroke-[1.75]" />
                  <span className="hidden sm:inline tabular-nums">Trains ({liveTracking.trains.length})</span>
                </button>

                <button
                  onClick={() => setShowLabels(prev => !prev)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl shadow-md ring-1 text-xs font-medium transition-colors ${
                    showLabels
                      ? 'bg-slate-900 text-white ring-slate-900'
                      : 'bg-white/92 backdrop-blur-md text-slate-700 ring-slate-900/10 hover:text-slate-950'
                  }`}
                >
                  <Tag className="w-3.5 h-3.5 stroke-[1.75]" />
                  <span className="hidden md:inline">Labels</span>
                </button>

                <button
                  onClick={handleResetView}
                  title="Reset map view"
                  aria-label="Reset map view"
                  className="p-2 rounded-xl bg-white/92 backdrop-blur-md shadow-md ring-1 ring-slate-900/10 text-slate-700 hover:text-slate-950 hover:bg-white transition-colors"
                >
                  <Maximize2 className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            </div>

            {/* Bottom-left stack: selected train card above one combined stats + legend panel */}
            <div className="absolute bottom-3 left-3 right-14 sm:right-auto z-[410] flex flex-col items-start gap-2 pointer-events-none">
              {/* Selected Train Detail Card */}
              {activeSelectedTrain && !selectedStation && (
                <div className="pointer-events-auto w-full sm:w-80 bg-white/96 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 p-3.5 space-y-2 animate-in fade-in duration-150">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: activeSelectedTrain.color }}
                        />
                        <span className="text-xs font-bold text-slate-950">{activeSelectedTrain.corridorName}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                          {TRACKING_META.badgeLabel}
                        </span>
                      </div>
                      <div className="text-[11px] font-medium text-slate-600 mt-0.5">
                        {activeSelectedTrain.directionLabel}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedTrain(null)}
                      aria-label="Close train details"
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Previous:</span>
                      <strong className="text-slate-900">{activeSelectedTrain.previousStation}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Approaching:</span>
                      <strong className="text-emerald-700">
                        {activeSelectedTrain.nextStation} (Est. ~{activeSelectedTrain.estimatedMinutesToNext}m)
                      </strong>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${activeSelectedTrain.segmentProgressPct}%`,
                          backgroundColor: activeSelectedTrain.color
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10.5px] text-slate-500 pt-0.5">
                      <span>Departed {activeSelectedTrain.departureTime}</span>
                      <span>
                        {activeSelectedTrain.isDwelling
                          ? 'At platform · ~40s dwell'
                          : activeSelectedTrain.speedKmh
                          ? `~${activeSelectedTrain.speedKmh} km/h${activeSelectedTrain.isSpeedRestricted ? ' (40 cap)' : ''}`
                          : `${activeSelectedTrain.phase} · ${activeSelectedTrain.headwayMin}m headway`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Combined Network Stats + Corridor Legend (desktop/tablet) */}
              <div className="hidden sm:flex pointer-events-auto flex-col gap-1.5 bg-white/92 backdrop-blur-md px-3 py-2 rounded-xl shadow-md ring-1 ring-slate-900/10 text-xs text-slate-700">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums whitespace-nowrap text-[11.5px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        scopeStats.activeLineMeta ? scopeStats.activeLineMeta.theme.dot : 'bg-slate-900'
                      }`}
                    />
                    {scopeStats.activeLineMeta
                      ? scopeStats.activeLineMeta.theme.fullName
                      : 'All Corridors'}
                  </span>
                  <span className="h-3 w-px bg-slate-200" />
                  <span>{scopeStats.stationCount} stns</span>
                  <span className="h-3 w-px bg-slate-200" />
                  <span>{scopeStats.lengthKm.toFixed(1)} km</span>
                  <span className="h-3 w-px bg-slate-200" />
                  <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                    <Car className="w-3.5 h-3.5 stroke-[1.75]" />
                    {scopeStats.parkedTotal.toLocaleString('en-IN')} parked
                  </span>
                </div>

                <div className="h-px w-full bg-slate-200/80" />

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {lineEntries.map(line => {
                    const isDimmed = selectedLine !== 'all' && selectedLine !== line.key;
                    return (
                      <button
                        key={line.key}
                        onClick={() =>
                          handleCorridorSelect(selectedLine === line.key ? 'all' : line.key)
                        }
                        className={`inline-flex items-center gap-1.5 font-medium transition-opacity ${
                          isDimmed ? 'opacity-40 hover:opacity-80' : 'opacity-100'
                        } text-slate-800`}
                      >
                        <span
                          className="w-3 h-1 rounded-full"
                          style={{ backgroundColor: line.color }}
                        />
                        <span>{line.theme.shortName}</span>
                      </button>
                    );
                  })}
                  <span className="h-3.5 w-px bg-slate-200" />
                  <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-900 border-2 border-white ring-1 ring-slate-900" />
                    <span>Interchange</span>
                  </span>
                  {showEstimatedTrains && (
                    <>
                      <span className="h-3.5 w-px bg-slate-200" />
                      <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium tabular-nums">
                        <span className="relative flex w-2 h-2">
                          <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                          <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                        </span>
                        {liveTracking.trains.length} trains
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Train Timings & Schedule-Based Tracking Summary */}
      <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/90 p-4 sm:p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs space-y-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3.5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-950 tracking-tight">
                Train Timings &amp; Live Estimates
              </h3>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 text-[11px] font-semibold tabular-nums">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                  <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </span>
                {liveTracking.trains.length} trains running
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {DAY_TYPE_LABELS[scheduleDayType] || 'Today'} timetable
              {manualDayType ? ' · manual' : ' · auto'}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 overflow-x-auto pb-0.5 no-scrollbar -mx-1 px-1">
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[11px] font-medium text-slate-400">Direction</span>
              <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-xs">
                {[
                  { id: 'all', label: 'Both' },
                  { id: 'A', label: 'A' },
                  { id: 'B', label: 'B' }
                ].map(d => (
                  <button
                    key={d.id}
                    type="button"
                    aria-pressed={trainDirectionFilter === d.id}
                    onClick={() => setTrainDirectionFilter(d.id)}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                      trainDirectionFilter === d.id
                        ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[11px] font-medium text-slate-400">Schedule</span>
              <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-xs">
                {[
                  { id: null, label: 'Auto' },
                  { id: 'weekday', label: 'Mon–Fri' },
                  { id: 'saturday', label: 'Sat' },
                  { id: 'sunday', label: 'Sun' }
                ].map(d => (
                  <button
                    key={String(d.id)}
                    type="button"
                    aria-pressed={manualDayType === d.id}
                    onClick={() => setManualDayType(d.id)}
                    className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap transition-all ${
                      manualDayType === d.id
                        ? 'bg-slate-900 text-white shadow-2xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Corridor cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {liveTracking.corridorStatuses.map(live => {
            const isClosed = /closed/i.test(live.phase || '');
            const [lineName, lineTag] = String(live.name || '').split(/\s*\((.*)\)\s*$/);
            const [freqMain, freqNote] = String(live.frequency || '').split(/\s*\((.*)\)\s*$/);
            const next = live.nextDepartureA;
            const rows = [
              { ...splitSched(live.sched?.firstA), last: to12h(live.sched?.lastA) },
              { ...splitSched(live.sched?.firstB), last: to12h(live.sched?.lastB) }
            ];

            return (
              <article
                key={live.id}
                className={`rounded-xl border overflow-hidden flex flex-col ${
                  isClosed ? 'border-slate-200 bg-slate-50/60' : 'border-slate-200/90 bg-white shadow-2xs'
                }`}
              >
                <div className={`h-1 ${live.dotClass} ${isClosed ? 'opacity-40' : ''}`} />

                <div className="p-3.5 flex flex-col gap-3.5 flex-1">
                  {/* Title + status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-950 leading-tight truncate">
                        {lineName}
                      </h4>
                      {lineTag && (
                        <div className="text-[11px] text-slate-400 font-medium mt-0.5">{lineTag}</div>
                      )}
                    </div>
                    <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10.5px] font-bold border ${live.badgeClass}`}>
                      {live.phase}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 leading-snug -mt-1.5">{live.route}</div>

                  {/* Next departure hero */}
                  <div className={`rounded-lg px-3 py-2.5 flex items-end justify-between gap-3 ${
                    isClosed ? 'bg-slate-100/80' : 'bg-slate-50 border border-slate-200/70'
                  }`}>
                    <div>
                      <div className="text-[11px] font-medium text-slate-500">
                        {isClosed ? 'Opens in' : 'Next departure'}
                      </div>
                      <div className={`mt-0.5 text-2xl font-bold tracking-tight tabular-nums leading-none ${
                        isClosed ? 'text-slate-500' : 'text-slate-950'
                      }`}>
                        {next ? formatMins(next.inMinutes) : '—'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-800 tabular-nums">
                        {next ? next.time12 : '—'}
                      </div>
                      {!isClosed && <div className="text-[11px] text-slate-400">from terminal</div>}
                    </div>
                  </div>

                  {/* Headway */}
                  {!isClosed && freqMain && (
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs text-slate-500 pt-0.5">Frequency</span>
                      <div className="text-right">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/15 text-xs font-semibold">
                          Every {freqMain.replace(/\s*mins?$/i, '')} min
                        </span>
                        {freqNote && (
                          <div className="text-[11px] text-slate-400 mt-1">{freqNote}</div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Service hours table */}
                  <div className="mt-auto pt-3 border-t border-slate-100">
                    <div className="grid grid-cols-[1fr_auto_auto] gap-x-3 gap-y-1.5 text-xs tabular-nums items-baseline">
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">Terminal</span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-right">First</span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 text-right">Last</span>
                      {rows.map((r, i) => (
                        <React.Fragment key={i}>
                          <span className="text-slate-700 truncate">{r.place}</span>
                          <span className="text-slate-600 text-right">{r.time}</span>
                          <span className="font-semibold text-slate-900 text-right">{r.last}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer disclaimer */}
        <p className="flex items-start gap-1.5 text-[11px] text-slate-400 leading-relaxed">
          <Info className="w-3.5 h-3.5 flex-shrink-0 mt-px" />
          <span>{TRACKING_META.disclaimer}</span>
        </p>
      </section>

      {/* ========================================================================= */}
      {/* IN-APP CLEAN CUSTOM STATION PICKER POPUP DIALOG (LINE-MATCHED BRANDING)   */}
      {/* ========================================================================= */}
      {stationPickerTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="station-picker-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-3.5 sm:p-5 animate-in fade-in duration-150"
          onClick={() => setStationPickerTarget(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col max-h-[82vh] overflow-hidden animate-in zoom-in-95 fade-in duration-200"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-150 flex items-center justify-between bg-slate-50/90 flex-shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <h3 id="station-picker-title" className="text-sm sm:text-base font-bold text-slate-950 leading-tight">
                    {stationPickerTarget === 'origin' ? 'Select Boarding Station' : 'Select Destination Station'}
                  </h3>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {stationPickerTarget === 'origin' ? 'Choose departure station from Chennai Metro' : 'Choose arrival station on Chennai Metro'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStationPickerTarget(null)}
                aria-label="Close station picker"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input Bar (No autoFocus - keyboard only appears when user taps it) */}
            <div className="p-3.5 border-b border-slate-150 bg-white space-y-2.5 flex-shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 stroke-[1.75] absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search station or landmark..."
                  value={stationPickerSearch}
                  onChange={e => setStationPickerSearch(e.target.value)}
                  className="w-full text-sm pl-9 pr-8 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white placeholder:text-slate-400 focus:outline-hidden focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition-all font-medium text-slate-900"
                />
                {stationPickerSearch && (
                  <button
                    type="button"
                    onClick={() => setStationPickerSearch('')}
                    aria-label="Clear station search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Line Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setStationPickerLineFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    stationPickerLineFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  All ({fullCatalog.length})
                </button>
                {lineEntries.map(line => {
                  const isLineActive = stationPickerLineFilter === line.key;
                  return (
                    <button
                      key={line.key}
                      type="button"
                      onClick={() => setStationPickerLineFilter(line.key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        isLineActive
                          ? line.theme.activeBtn + ' shadow-2xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isLineActive ? 'bg-white' : line.theme.dot}`} />
                      <span>{line.theme.shortName}</span>
                      <span className="text-[10px] opacity-75 tabular-nums">({line.count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Station List */}
            <div className={`flex-1 overflow-y-auto divide-y divide-slate-100 p-2.5 ${THIN_SCROLLBAR}`}>
              {stationPickerStations.length > 0 ? (
                stationPickerLineFilter === 'all' && !stationPickerSearch.trim() ? (
                  lineEntries.map(line => {
                    const stationsInLine = stationPickerStations.filter(st => st.lineKey === line.key);
                    if (stationsInLine.length === 0) return null;
                    return (
                      <div key={line.key} className="py-1.5">
                        <div className="sticky top-0 z-10 px-3 py-1.5 bg-slate-50/95 backdrop-blur-xs flex items-center justify-between text-xs font-bold rounded-lg border border-slate-200/70 mb-1.5 shadow-2xs">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: line.color }} />
                            <span className="text-slate-900">{line.name}</span>
                          </div>
                          <span className="text-[10px] px-2 py-0.5 rounded-md font-semibold text-white shadow-2xs" style={{ backgroundColor: line.color }}>
                            {line.count} stations
                          </span>
                        </div>
                        <div className="space-y-1">
                          {stationsInLine.map(st => {
                            const isCurrentTarget =
                              (stationPickerTarget === 'origin' && originId === st.id) ||
                              (stationPickerTarget === 'dest' && destId === st.id);
                            const isOppositeTarget =
                              (stationPickerTarget === 'origin' && destId === st.id) ||
                              (stationPickerTarget === 'dest' && originId === st.id);

                            return (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => {
                                  if (stationPickerTarget === 'origin') {
                                    setOriginId(st.id);
                                  } else {
                                    setDestId(st.id);
                                  }
                                  setStationPickerTarget(null);
                                }}
                                className={`w-full text-left px-3.5 py-3 rounded-xl transition-all flex items-center justify-between gap-3 group ${
                                  isCurrentTarget
                                    ? 'bg-blue-50/90 text-blue-950 font-semibold ring-1 ring-blue-600/25'
                                    : 'hover:bg-slate-50/90 active:bg-slate-100 text-slate-800'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div
                                    className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow-2xs"
                                    style={{ backgroundColor: st.lineColor }}
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm sm:text-base font-bold text-slate-950 leading-snug truncate">
                                        {st.name}
                                      </span>
                                      {st.isInterchange && (
                                        <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-900 text-white flex-shrink-0 tracking-wide">
                                          Interchange
                                        </span>
                                      )}
                                      {isOppositeTarget && (
                                        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-100 text-amber-900 flex-shrink-0">
                                          {stationPickerTarget === 'origin' ? 'Current Destination' : 'Current Origin'}
                                        </span>
                                      )}
                                    </div>
                                    <div className="text-xs text-slate-500 font-medium truncate mt-1 flex items-center gap-1.5">
                                      <span style={{ color: st.lineColor }} className="font-semibold">{st.lineName}</span>
                                      <span className="text-slate-300">·</span>
                                      <span>Stop #{st.stopNumber}</span>
                                      <span className="text-slate-300">·</span>
                                      <span className="capitalize">{st.type}</span>
                                    </div>
                                  </div>
                                </div>

                                {isCurrentTarget ? (
                                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                                    <Check className="w-4 h-4 stroke-[2.5]" />
                                  </div>
                                ) : (
                                  <span
                                    className="text-xs px-2.5 py-1 rounded-md font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                    style={{ backgroundColor: st.lineColor }}
                                  >
                                    Select
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="space-y-1">
                    {stationPickerStations.map(st => {
                      const isCurrentTarget =
                        (stationPickerTarget === 'origin' && originId === st.id) ||
                        (stationPickerTarget === 'dest' && destId === st.id);
                      const isOppositeTarget =
                        (stationPickerTarget === 'origin' && destId === st.id) ||
                        (stationPickerTarget === 'dest' && originId === st.id);

                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            if (stationPickerTarget === 'origin') {
                              setOriginId(st.id);
                            } else {
                              setDestId(st.id);
                            }
                            setStationPickerTarget(null);
                          }}
                          className={`w-full text-left px-3.5 py-3 rounded-xl transition-all flex items-center justify-between gap-3 group ${
                            isCurrentTarget
                              ? 'bg-blue-50/90 text-blue-950 font-semibold ring-1 ring-blue-600/25'
                              : 'hover:bg-slate-50/90 active:bg-slate-100 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow-2xs"
                              style={{ backgroundColor: st.lineColor }}
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm sm:text-base font-bold text-slate-950 leading-snug truncate">
                                  {st.name}
                                </span>
                                {st.isInterchange && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-900 text-white flex-shrink-0 tracking-wide">
                                    Interchange
                                  </span>
                                )}
                                {isOppositeTarget && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-amber-100 text-amber-900 flex-shrink-0">
                                    {stationPickerTarget === 'origin' ? 'Current Destination' : 'Current Origin'}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-slate-500 font-medium truncate mt-1 flex items-center gap-1.5">
                                <span style={{ color: st.lineColor }} className="font-semibold">{st.lineName}</span>
                                <span className="text-slate-300">·</span>
                                <span>Stop #{st.stopNumber}</span>
                                <span className="text-slate-300">·</span>
                                <span className="capitalize">{st.type}</span>
                              </div>
                            </div>
                          </div>

                          {isCurrentTarget ? (
                            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                              <Check className="w-4 h-4 stroke-[2.5]" />
                            </div>
                          ) : (
                            <span
                              className="text-xs px-2.5 py-1 rounded-md font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                              style={{ backgroundColor: st.lineColor }}
                            >
                              Select
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )
              ) : (
                <div className="py-12 text-center text-xs text-slate-400 space-y-1.5">
                  <MapPin className="w-6 h-6 mx-auto text-slate-300 stroke-[1.75]" />
                  <div className="text-sm font-semibold text-slate-600">No stations found</div>
                  <div>No station matched &ldquo;{stationPickerSearch}&rdquo;.</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}