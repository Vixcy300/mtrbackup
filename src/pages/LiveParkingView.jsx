import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Car,
  Bike,
  BatteryCharging,
  Search,
  ChevronRight,
  X,
  Info,
  LayoutGrid,
  Table as TableIcon,
  ShieldAlert,
  Building2,
  ExternalLink,
  Ban
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { SystemMessage } from '@/components/ui/system-message';
import MetricCard from '../components/MetricCard';
import {
  getLotLine,
  OFFICIAL_PARKING_AREAS_FALLBACK,
  normalizeStationKey
} from '../data/officialParkingAvailability';
import { METRO_LINES_GEO } from '../data/chennaiMetroGeo';
import '../chartConfig';

const CHART_FONT = "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const LINES = [
  { id: '01', label: 'Blue Line (Line 01)', shortLabel: 'Blue (01)', dotClass: 'bg-blue-600', badgeClass: 'bg-blue-50 text-blue-700 border-blue-200' },
  { id: '02', label: 'Green Line (Line 02)', shortLabel: 'Green (02)', dotClass: 'bg-emerald-600', badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: '04', label: 'Yellow Line (Corridor 04)', shortLabel: 'Yellow (04)', dotClass: 'bg-amber-500', badgeClass: 'bg-amber-50 text-amber-800 border-amber-200' }
];

function getStatusStyle(bg, capacity, available) {
  if (capacity === 0 || bg === 'Grey') {
    return {
      dot: 'bg-neutral-400',
      text: 'text-neutral-500',
      badge: 'bg-neutral-100 text-neutral-600 border-neutral-200',
      label: 'Facility Not Available'
    };
  }
  if (bg === 'Red' || (capacity > 0 && available === 0)) {
    return {
      dot: 'bg-red-500',
      text: 'text-red-700',
      badge: 'bg-red-50 text-red-700 border-red-200',
      label: 'No Space Available'
    };
  }
  if (bg === 'Orange') {
    return {
      dot: 'bg-amber-600',
      text: 'text-amber-800',
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
      label: 'Between 0-25%'
    };
  }
  if (bg === 'Yellow') {
    return {
      dot: 'bg-yellow-500',
      text: 'text-yellow-800',
      badge: 'bg-yellow-50 text-yellow-800 border-yellow-200',
      label: 'Between 25-50%'
    };
  }
  return {
    dot: 'bg-emerald-500',
    text: 'text-emerald-700',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    label: 'Greater Than 50%'
  };
}

function getStationStatus(totalCapacity, availableSlots) {
  if (!totalCapacity || totalCapacity === 0) {
    return {
      status: 'Facility Not Available',
      badgeClass: 'text-neutral-600 bg-neutral-100 border-neutral-200',
      dotClass: 'bg-neutral-400'
    };
  }

  if (availableSlots === 0 || availableSlots <= 0) {
    return {
      status: 'No Space Available',
      badgeClass: 'text-red-700 bg-red-50 border-red-200/80',
      dotClass: 'bg-red-500'
    };
  }

  const freePct = (availableSlots / totalCapacity) * 100;

  if (freePct > 50) {
    return {
      status: '>50% Free',
      badgeClass: 'text-emerald-700 bg-emerald-50 border-emerald-200/80',
      dotClass: 'bg-emerald-500'
    };
  }
  if (freePct >= 25) {
    return {
      status: '25-50% Free',
      badgeClass: 'text-yellow-800 bg-yellow-50 border-yellow-200/80',
      dotClass: 'bg-yellow-500'
    };
  }
  return {
    status: '0-25% Free',
    badgeClass: 'text-amber-800 bg-amber-50 border-amber-200/80',
    dotClass: 'bg-amber-600'
  };
}

export default function LiveParkingView({
  parkingSummary,
  parkingStations,
  parkingHourly,
  parkingCapacity = null,
  parkingAvailability = OFFICIAL_PARKING_AREAS_FALLBACK,
  officialStationParkingMap = null,
  isLoading,
  dateIndex
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [activeLine, setActiveLine] = useState('01');
  const [tableLineFilter, setTableLineFilter] = useState('all'); // 'all' | '01' | '02' | '04'
  const [stationSearch, setStationSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('all'); // 'all', 'bike', 'car', 'ev'
  const [sortBy, setSortBy] = useState('sequence'); // 'sequence', 'highest', 'lowest'
  const [selectedStationName, setSelectedStationName] = useState(null);
  const tableSectionRef = useRef(null);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedStationName(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Summary Metrics
  const totalVehicles = parkingSummary?.totalVehicles || 0;
  const twoWheelers = parkingSummary?.twoWheeler || 0;
  const fourWheelers = parkingSummary?.fourWheeler || 0;
  const evTotal = (parkingSummary?.eTwoWheeler || 0) + (parkingSummary?.eFourWheeler || 0);

  // Calculate official total capacity across all lots
  const officialTotals = useMemo(() => {
    const lots = Array.isArray(parkingAvailability) ? parkingAvailability : OFFICIAL_PARKING_AREAS_FALLBACK;
    let cap = 0;
    let occ = 0;
    let free = 0;
    lots.forEach(lot => {
      const lCap = (lot.twoWheelerCapacity || 0) + (lot.threeNFourWheelerCapacity || 0) + (lot.sixNEightWheelerCapacity || 0) + (lot.hTwoWheelerCapacity || 0) + (lot.hFourWheelerCapacity || 0);
      const lOcc = (lot.twoWheelerOccupied || 0) + (lot.threeNFourWheelerOccupied || 0) + (lot.sixNEightWheelerOccupied || 0) + (lot.hTwoWheelerOccupied || 0) + (lot.hFourWheelerOccupied || 0);
      const lFree = (lot.twoWheelerAvailable || 0) + (lot.threeNFourWheelerAvailable || 0) + (lot.sixNEightWheelerAvailable || 0) + (lot.hTwoWheelerAvailable || 0) + (lot.hFourWheelerAvailable || 0);
      cap += lCap;
      occ += lOcc;
      free += lFree;
    });
    return { capacity: cap, occupied: occ, available: free };
  }, [parkingAvailability]);

  // Active Line Data
  const currentLineData = useMemo(() => {
    if (!parkingStations || !Array.isArray(parkingStations)) return null;
    return parkingStations.find(
      s => s.line === activeLine || s.line === String(parseInt(activeLine, 10))
    );
  }, [parkingStations, activeLine]);

  // Helper to resolve official capacity object by station name
  const getStationCapacity = (stationName) => {
    if (!parkingCapacity || typeof parkingCapacity !== 'object') return null;
    if (parkingCapacity[stationName]) return parkingCapacity[stationName];

    const normalized = normalizeStationKey(stationName)
      .replace(/thiruvottiyur/g, 'thiruvotriyur')
      .replace(/iyyappanthangal/g, 'iyyapanthangal');
    if (!normalized) return null;

    const matchedKey = Object.keys(parkingCapacity).find((k) => {
      const cleanKey = normalizeStationKey(k)
        .replace(/thiruvottiyur/g, 'thiruvotriyur')
        .replace(/iyyappanthangal/g, 'iyyapanthangal');
      if (!cleanKey) return false;
      if (cleanKey === normalized) return true;
      if (cleanKey.includes('depot') !== normalized.includes('depot')) return false;
      if (cleanKey.includes('theradi') !== normalized.includes('theradi')) return false;
      return (
        (cleanKey.length >= 5 && normalized.includes(cleanKey)) ||
        (normalized.length >= 5 && cleanKey.includes(normalized))
      );
    });

    return matchedKey ? parkingCapacity[matchedKey] : null;
  };

  // Base station metrics (includes ALL corridor stations, marking ones without CMRL parking cleanly)
  const allLineStations = useMemo(() => {
    const categories = currentLineData?.categories || [];
    const series = currentLineData?.series || [];

    const getSeriesData = (name) => {
      const found = series.find(s => s.name.toLowerCase() === name.toLowerCase());
      return found ? found.data : [];
    };

    const bikes = getSeriesData('Bike');
    const cars = getSeriesData('Car');
    const totals = getSeriesData('Total Vehicles');
    const eTwo = getSeriesData('e-Two Wheeler');
    const eFour = getSeriesData('e-Four Wheeler');
    const passes = getSeriesData('Pass Vehicles');

    const normalizeForMatch = (s = '') =>
      normalizeStationKey(s)
        .replace(/thiruvottiyur/g, 'thiruvotriyur')
        .replace(/iyyappanthangal/g, 'iyyapanthangal');

    const apiIndexByNorm = new Map();
    categories.forEach((catName, idx) => {
      apiIndexByNorm.set(normalizeForMatch(catName), idx);
    });

    const findApiIdx = (geoName) => {
      const normGeo = normalizeForMatch(geoName);
      if (apiIndexByNorm.has(normGeo)) return apiIndexByNorm.get(normGeo);
      for (const [k, idx] of apiIndexByNorm.entries()) {
        if (k.includes('depot') !== normGeo.includes('depot')) continue;
        if (k.includes('theradi') !== normGeo.includes('theradi')) continue;
        if ((k.length >= 5 && normGeo.includes(k)) || (normGeo.length >= 5 && k.includes(normGeo))) {
          return idx;
        }
      }
      return -1;
    };

    const geoKey = activeLine === '01' ? 'line1' : activeLine === '02' ? 'line2' : 'line4';
    const rawGeoStations = METRO_LINES_GEO[geoKey]?.stations || [];
    const orderedGeoStations = activeLine === '04' ? [...rawGeoStations].reverse() : rawGeoStations;

    const matchedApiIndices = new Set();

    const buildStationRow = (displayName, apiIdx, orderIdx) => {
      const hasApi = apiIdx >= 0;
      if (hasApi) matchedApiIndices.add(apiIdx);

      const bikeCount = hasApi ? (bikes[apiIdx] || 0) : 0;
      const carCount = hasApi ? (cars[apiIdx] || 0) : 0;
      const eTwoCount = hasApi ? (eTwo[apiIdx] || 0) : 0;
      const eFourCount = hasApi ? (eFour[apiIdx] || 0) : 0;
      const evCount = eTwoCount + eFourCount;
      const passCount = hasApi ? (passes[apiIdx] || 0) : 0;
      const total = hasApi ? (totals[apiIdx] || (bikeCount + carCount + evCount + passCount)) : 0;

      const cap = getStationCapacity(hasApi ? categories[apiIdx] : displayName) || getStationCapacity(displayName);
      const totalCapacity = cap?.totalCapacity ?? 0;
      const hasParkingFacility = totalCapacity > 0;
      const availableSlots = hasParkingFacility
        ? (cap?.availableSlots !== undefined ? cap.availableSlots : Math.max(0, totalCapacity - total))
        : 0;
      const totalOccupied = hasParkingFacility
        ? (cap?.totalOccupied !== undefined ? cap.totalOccupied : Math.max(0, totalCapacity - availableSlots))
        : 0;
      const utilizationPct =
        hasParkingFacility && totalCapacity > 0
          ? Math.min(100, (totalOccupied / totalCapacity) * 100)
          : null;

      const statusMeta = getStationStatus(hasParkingFacility ? totalCapacity : 0, availableSlots);

      return {
        name: hasApi ? categories[apiIdx] : displayName,
        total,
        bikeCount,
        carCount,
        eTwoCount,
        eFourCount,
        evCount,
        passCount,
        capacity: cap,
        totalCapacity: hasParkingFacility ? totalCapacity : 0,
        hasParkingFacility,
        totalOccupied,
        availableSlots,
        utilizationPct,
        occupancyStatus: statusMeta.status,
        statusBadgeClass: statusMeta.badgeClass,
        statusDotClass: statusMeta.dotClass,
        lots: cap?.lots || [],
        originalIndex: orderIdx
      };
    };

    const raw = orderedGeoStations.map((st, idx) => {
      const apiIdx = findApiIdx(st.name);
      return buildStationRow(st.name, apiIdx, idx);
    });

    // Append any extra API-returned entries not covered in geo list (if any)
    categories.forEach((catName, apiIdx) => {
      if (!matchedApiIndices.has(apiIdx)) {
        raw.push(buildStationRow(catName, apiIdx, raw.length));
      }
    });

    const lineTotal = raw.reduce((sum, s) => sum + s.total, 0);
    const rankedNames = [...raw]
      .sort((a, b) => b.total - a.total)
      .map(s => s.name);

    return raw.map(s => ({
      ...s,
      lineRank: rankedNames.indexOf(s.name) + 1,
      lineCount: raw.length,
      lineSharePct: lineTotal > 0 ? (s.total / lineTotal) * 100 : 0
    }));
  }, [currentLineData, parkingCapacity, activeLine]);

  // Filtered and sorted stations for the grid
  const stationsList = useMemo(() => {
    let list = [...allLineStations];

    if (stationSearch) {
      const q = stationSearch.trim().toLowerCase();
      if (q) {
        list = list.filter(item => item.name.toLowerCase().includes(q));
      }
    }

    if (vehicleFilter === 'bike') {
      list = list.filter(item => (item.capacity?.bikeCapacity > 0) || item.bikeCount > 0);
    } else if (vehicleFilter === 'car') {
      list = list.filter(item => (item.capacity?.carCapacity > 0) || item.carCount > 0);
    } else if (vehicleFilter === 'ev') {
      list = list.filter(item => item.evCount > 0);
    }

    if (sortBy === 'highest') {
      list.sort((a, b) => b.total - a.total);
    } else if (sortBy === 'lowest') {
      list.sort((a, b) => a.total - b.total);
    } else {
      list.sort((a, b) => a.originalIndex - b.originalIndex);
    }

    return list;
  }, [allLineStations, stationSearch, vehicleFilter, sortBy]);

  // Stations at 100% capacity (0 available bays)
  const fullCapacityStations = useMemo(() => {
    return allLineStations.filter(s => s.totalCapacity > 0 && s.availableSlots === 0);
  }, [allLineStations]);

  // Filtered 82 Parking Lots for the Official CMRL Table View
  const filteredParkingAreas = useMemo(() => {
    const list = Array.isArray(parkingAvailability) ? parkingAvailability : OFFICIAL_PARKING_AREAS_FALLBACK;
    return list.filter(lot => {
      const line = getLotLine(lot.stationName);
      if (tableLineFilter !== 'all' && line !== tableLineFilter) {
        return false;
      }
      if (tableSearch.trim()) {
        const q = tableSearch.toLowerCase();
        const matchStation = (lot.stationName || '').toLowerCase().includes(q);
        const matchArea = (lot.parkingAreaName || '').toLowerCase().includes(q);
        const matchCode = (lot.stationCode || '').toLowerCase().includes(q);
        if (!matchStation && !matchArea && !matchCode) return false;
      }
      return true;
    });
  }, [parkingAvailability, tableLineFilter, tableSearch]);

  // Currently opened station in the detail drawer
  const selectedStation = useMemo(() => {
    if (!selectedStationName) return null;
    return allLineStations.find(s => s.name === selectedStationName) || null;
  }, [allLineStations, selectedStationName]);

  const activeLineMeta = LINES.find(l => l.id === activeLine) || LINES[0];

  // Hourly Parking Chart Data
  const hourlyChartConfig = useMemo(() => {
    if (!parkingHourly || !parkingHourly.categories) {
      return { labels: [], totalData: [], bikeData: [], peakHour: null, maxCount: 0 };
    }

    const labels = parkingHourly.categories.map(c =>
      typeof c === 'string' && c.length >= 5 ? c.substring(0, 5) : c
    );

    const series = parkingHourly.series || [];
    const totalSeries = series.find(s => s.name.toLowerCase().includes('total')) || series[0];
    const bikeSeries = series.find(s => s.name.toLowerCase() === 'bike');

    const totalData = totalSeries ? totalSeries.data : [];
    const bikeData = bikeSeries ? bikeSeries.data : [];

    let maxVal = 0;
    let maxIdx = 0;
    totalData.forEach((val, i) => {
      if (val > maxVal) {
        maxVal = val;
        maxIdx = i;
      }
    });

    return {
      labels,
      totalData,
      bikeData,
      peakHour: maxVal > 0 ? labels[maxIdx] : null,
      maxCount: maxVal
    };
  }, [parkingHourly]);

  const formatShare = (part, whole) => {
    if (!whole || part <= 0) return '0%';
    const pct = (part / whole) * 100;
    if (pct < 0.1) return '<0.1%';
    return `${pct.toFixed(1)}%`;
  };

  return (
    <div className="space-y-4 sm:space-y-6 text-neutral-900">
      {/* Mobile Hero Parking Card */}
      <section className="md:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-5 text-white shadow-[0_14px_34px_rgba(14,52,112,0.26)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-400/15 blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live Park &amp; Ride
            </span>
            <span className="text-[11px] font-semibold text-blue-100/90 tabular-nums">
              {officialTotals.available.toLocaleString('en-IN')} bays free
            </span>
          </div>

          <div className="mt-3">
            <div className="text-[42px] font-extrabold leading-none tracking-tight text-white tabular-nums">
              {totalVehicles.toLocaleString('en-IN')}
            </div>
            <p className="mt-1.5 text-xs font-medium text-blue-100/80 tabular-nums">
              Vehicles parked · {officialTotals.capacity.toLocaleString('en-IN')} total bays
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 bg-white/10 p-1 rounded-xl border border-white/15 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-blue-100 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Station Cards</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg font-semibold transition-all ${
                viewMode === 'table'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-blue-100 hover:text-white'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>82-Lot Table</span>
            </button>
          </div>
        </div>
      </section>

      {/* Operational Header Strip (Desktop & Tablet) */}
      <div className="hidden md:flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-neutral-200">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm sm:text-base font-semibold text-neutral-950 tracking-tight">
              Station Parking & Park-and-Ride Telemetry
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
              Official CMRL Real-Time Feed
            </span>
          </div>
        </div>

        {/* View Switcher & Live indicator */}
        <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
          <div className="grid grid-cols-2 flex-1 sm:flex-initial sm:inline-flex bg-neutral-100 p-0.5 rounded-lg border border-neutral-200 text-xs">
            <button
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-neutral-950 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Station Cards</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-neutral-950 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="hidden sm:inline">Official 82-Lot Table</span>
              <span className="sm:hidden">82-Lot Table</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-neutral-100 text-neutral-700 border border-neutral-200 flex-shrink-0">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                dateIndex === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'
              }`}
            />
            <span className="hidden md:inline">{dateIndex === 0 ? 'Boom Gate Telemetry Active' : 'Historical Archive'}</span>
            <span className="md:hidden">{dateIndex === 0 ? 'Live Feed' : 'Archive'}</span>
          </div>
        </div>
      </div>

      {/* Parking 100% Capacity Alert via SystemMessage */}
      {fullCapacityStations.length > 0 && (
        <SystemMessage
          variant="warning"
          fill
          className="shadow-2xs"
          cta={{
            label: "Inspect Full Lots",
            onClick: () => {
              setViewMode('table');
              setTableLineFilter('all');
              if (fullCapacityStations[0]?.name) {
                setTableSearch(fullCapacityStations[0].name);
              }
              setTimeout(() => {
                tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 100);
            }
          }}
        >
          High Occupancy Bottleneck: <strong className="font-semibold text-amber-900">{fullCapacityStations.length} station parking facilities</strong> currently operate at 100% capacity with 0 free bays ({fullCapacityStations.slice(0, 3).map(s => s.name).join(', ')}{fullCapacityStations.length > 3 ? '...' : ''}). Please consider adjacent park-and-ride stations.
        </SystemMessage>
      )}

      {/* Top 4 Parking KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <MetricCard
          title="Total Parked Vehicles"
          value={totalVehicles}
          subtext={`Capacity: ${officialTotals.capacity.toLocaleString('en-IN')} bays (${officialTotals.available.toLocaleString('en-IN')} free)`}
          icon={Car}
          variant="hero"
          badge={dateIndex === 0 ? 'Live' : '24h Total'}
          className="hidden md:flex"
        />
        <MetricCard
          title="Two-Wheelers"
          value={twoWheelers}
          subtext="Daily commuter bikes & scooters"
          icon={Bike}
          variant="blue"
          progress={totalVehicles > 0 ? (twoWheelers / totalVehicles) * 100 : 0}
        />
        <MetricCard
          title="Four-Wheelers"
          value={fourWheelers}
          subtext="Covered & multi-level car bays"
          icon={Car}
          variant="purple"
          progress={totalVehicles > 0 ? (fourWheelers / totalVehicles) * 100 : 0}
        />
        <MetricCard
          title="EV Charging Bays"
          value={evTotal}
          subtext={`${(parkingSummary?.eTwoWheeler || 0).toLocaleString('en-IN')} EV bikes · ${(parkingSummary?.eFourWheeler || 0).toLocaleString('en-IN')} EV cars`}
          icon={BatteryCharging}
          variant="emerald"
          className="col-span-2 lg:col-span-1"
          progress={totalVehicles > 0 ? (evTotal / totalVehicles) * 100 : 0}
        />
      </div>

      {/* Hourly Parking Occupancy Chart */}
      <section className="bg-white rounded-2xl sm:rounded-lg border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-none">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-5">
          <div>
            <h3 className="text-sm font-semibold text-neutral-950">
              Hourly Parking Occupancy
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs">
            {hourlyChartConfig.peakHour && (
              <div className="flex items-center gap-1.5 text-neutral-700 bg-neutral-50 border border-neutral-200 px-2 py-1 rounded-md text-[11px] sm:text-xs">
                <span className="text-neutral-500">Peak:</span>
                <span className="font-semibold tabular-nums text-neutral-950">
                  {hourlyChartConfig.peakHour}
                </span>
                <span className="text-neutral-400">·</span>
                <span className="font-medium tabular-nums text-neutral-700">
                  {hourlyChartConfig.maxCount.toLocaleString('en-IN')} vehicles
                </span>
              </div>
            )}

            <div className="flex items-center gap-3 text-neutral-500 text-[11px] sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-blue-600" />
                Total
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-neutral-900" />
                Two-Wheelers
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar pb-1 -mx-3.5 sm:mx-0 px-3.5 sm:px-0">
          <div className="min-w-[580px] sm:min-w-[640px] h-[240px] sm:h-[260px]">
            {hourlyChartConfig.labels.length > 0 ? (
              <Bar
                data={{
                  labels: hourlyChartConfig.labels,
                  datasets: [
                    {
                      type: 'line',
                      label: 'Two-Wheelers',
                      data: hourlyChartConfig.bikeData,
                      borderColor: '#171717',
                      borderWidth: 1.75,
                      pointBackgroundColor: '#171717',
                      pointRadius: 2,
                      pointHoverRadius: 4,
                      tension: 0.3,
                      fill: false,
                      order: 1
                    },
                    {
                      type: 'bar',
                      label: 'Total Vehicles',
                      data: hourlyChartConfig.totalData,
                      backgroundColor: 'rgba(37, 99, 235, 0.8)',
                      hoverBackgroundColor: '#1d4ed8',
                      borderRadius: 2,
                      maxBarThickness: 28,
                      order: 2
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  interaction: { mode: 'index', intersect: false },
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: '#171717',
                      titleFont: { family: CHART_FONT, size: 12, weight: '600' },
                      bodyFont: { family: CHART_FONT, size: 12 },
                      padding: 10,
                      cornerRadius: 6,
                      callbacks: {
                        label: ctx =>
                          ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('en-IN')}`
                      }
                    }
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      border: { color: '#e5e5e5' },
                      ticks: { font: { family: CHART_FONT, size: 11 }, color: '#737373' }
                    },
                    y: {
                      grid: { color: '#f5f5f5' },
                      border: { display: false },
                      ticks: {
                        font: { family: CHART_FONT, size: 11 },
                        color: '#737373',
                        callback: val => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)
                      }
                    }
                  }
                }}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-neutral-400">
                {isLoading ? 'Loading hourly parking trends...' : 'No hourly parking data available'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* VIEW MODE 1: OFFICIAL 82-LOT AVAILABILITY TABLE                           */}
      {/* ========================================================================= */}
      {viewMode === 'table' && (
        <section ref={tableSectionRef} className="bg-white rounded-2xl sm:rounded-lg border border-slate-200/80 sm:border-neutral-200 overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-none">
          {/* Official CMRL Color Legend Strip */}
          <div className="p-3 sm:p-4 bg-neutral-50/80 border-b border-neutral-200 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-neutral-900">Official Availability Legend:</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-[11px] sm:text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Greater Than 50%
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-yellow-800">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                Between 25-50%
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-amber-800">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Between 0-25%
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-red-800">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
                No Space Available
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-neutral-600">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-400" />
                Facility Not Available
              </span>
            </div>
          </div>

          {/* Table Toolbar */}
          <div className="p-3.5 sm:p-4 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setTableLineFilter('all')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  tableLineFilter === 'all'
                    ? 'bg-neutral-900 text-white border-neutral-900'
                    : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                }`}
              >
                All Corridors ({filteredParkingAreas.length})
              </button>
              {LINES.map(line => (
                <button
                  key={line.id}
                  onClick={() => setTableLineFilter(line.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                    tableLineFilter === line.id
                      ? 'bg-white font-semibold text-neutral-950 border-neutral-400 shadow-2xs'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${line.dotClass}`} />
                  <span className="hidden sm:inline">{line.label}</span>
                  <span className="sm:hidden font-semibold">{line.shortLabel}</span>
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Search station or lot name..."
                value={tableSearch}
                onChange={e => setTableSearch(e.target.value)}
                className="w-full text-xs pl-8 pr-7 py-1.5 rounded-md border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-hidden focus:border-neutral-400 transition-colors"
              />
              {tableSearch && (
                <button
                  type="button"
                  onClick={() => setTableSearch('')}
                  aria-label="Clear table search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-neutral-400 hover:text-neutral-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Official 82-Lot Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse text-xs min-w-[700px]">
              <thead>
                <tr className="bg-neutral-50/90 border-b border-neutral-200 text-neutral-600 font-semibold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-3 sm:px-4 min-w-[160px] sticky left-0 bg-neutral-50 sticky-col-shadow z-10">Station Name</th>
                  <th className="py-3 px-2 sm:px-3 min-w-[120px]">Parking Area</th>
                  <th className="py-3 px-2 text-center border-l border-neutral-200" colSpan={3}>
                    Two Wheeler
                  </th>
                  <th className="py-3 px-2 text-center border-l border-neutral-200" colSpan={3}>
                    Three/Four Wheeler
                  </th>
                  <th className="py-3 px-2 text-center border-l border-neutral-200" colSpan={3}>
                    Six/Eight Wheeler
                  </th>
                  <th className="py-3 px-2 text-center border-l border-neutral-200" colSpan={2}>
                    Differently Abled
                  </th>
                </tr>
                <tr className="bg-neutral-100/60 border-b border-neutral-200 text-neutral-500 font-medium text-[11px] tabular-nums">
                  <th className="py-1.5 px-3 sm:px-4 sticky left-0 bg-neutral-100 sticky-col-shadow z-10"></th>
                  <th className="py-1.5 px-2 sm:px-3"></th>
                  {/* Two Wheeler subheaders */}
                  <th className="py-1.5 px-2 text-center border-l border-neutral-200">Cap</th>
                  <th className="py-1.5 px-2 text-center">Occ</th>
                  <th className="py-1.5 px-2 text-center">Avail</th>
                  {/* Three/Four Wheeler subheaders */}
                  <th className="py-1.5 px-2 text-center border-l border-neutral-200">Cap</th>
                  <th className="py-1.5 px-2 text-center">Occ</th>
                  <th className="py-1.5 px-2 text-center">Avail</th>
                  {/* Six/Eight Wheeler subheaders */}
                  <th className="py-1.5 px-2 text-center border-l border-neutral-200">Cap</th>
                  <th className="py-1.5 px-2 text-center">Occ</th>
                  <th className="py-1.5 px-2 text-center">Avail</th>
                  {/* Differently Abled subheaders */}
                  <th className="py-1.5 px-2 text-center border-l border-neutral-200">2W Avail</th>
                  <th className="py-1.5 px-2 text-center">4W Avail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/80">
                {filteredParkingAreas.map((lot, idx) => {
                  const line = getLotLine(lot.stationName);
                  const lineMeta = LINES.find(l => l.id === line);
                  const twoStyle = getStatusStyle(lot.twoWheelerBg, lot.twoWheelerCapacity, lot.twoWheelerAvailable);
                  const fourStyle = getStatusStyle(lot.threeNFourWheelerBg, lot.threeNFourWheelerCapacity, lot.threeNFourWheelerAvailable);
                  const sixStyle = getStatusStyle(lot.sixNEightWheelerBg, lot.sixNEightWheelerCapacity, lot.sixNEightWheelerAvailable);

                  return (
                    <tr key={`${lot.stationName}-${lot.parkingAreaName}-${idx}`} className="hover:bg-neutral-50/80 transition-colors">
                      <td className="py-2.5 sm:py-3 px-3 sm:px-4 font-semibold text-neutral-900 sticky left-0 bg-white sticky-col-shadow z-10">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${lineMeta?.dotClass || 'bg-neutral-400'}`} />
                          <span className="truncate max-w-[150px] sm:max-w-none">{lot.stationName}</span>
                        </div>
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 sm:px-3 text-neutral-600 font-medium">
                        <span className="font-mono text-[11px] bg-neutral-100 px-1.5 py-0.5 rounded border border-neutral-200 truncate inline-block max-w-[120px] sm:max-w-none">
                          {lot.parkingAreaName}
                        </span>
                      </td>

                      {/* Two Wheeler */}
                      <td className="py-2.5 sm:py-3 px-2 text-center border-l border-neutral-200 tabular-nums font-medium text-neutral-700">
                        {lot.twoWheelerCapacity}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums text-neutral-700">
                        {lot.twoWheelerOccupied}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums">
                        {lot.twoWheelerCapacity === 0 ? (
                          <span className="text-[10px] text-neutral-400">N/A</span>
                        ) : (
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold border ${twoStyle.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${twoStyle.dot}`} />
                            {lot.twoWheelerAvailable}
                          </span>
                        )}
                      </td>

                      {/* Three/Four Wheeler */}
                      <td className="py-2.5 sm:py-3 px-2 text-center border-l border-neutral-200 tabular-nums font-medium text-neutral-700">
                        {lot.threeNFourWheelerCapacity}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums text-neutral-700">
                        {lot.threeNFourWheelerOccupied}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums">
                        {lot.threeNFourWheelerCapacity === 0 ? (
                          <span className="text-[10px] text-neutral-400">N/A</span>
                        ) : (
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold border ${fourStyle.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${fourStyle.dot}`} />
                            {lot.threeNFourWheelerAvailable}
                          </span>
                        )}
                      </td>

                      {/* Six/Eight Wheeler */}
                      <td className="py-2.5 sm:py-3 px-2 text-center border-l border-neutral-200 tabular-nums font-medium text-neutral-700">
                        {lot.sixNEightWheelerCapacity}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums text-neutral-700">
                        {lot.sixNEightWheelerOccupied}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums">
                        {lot.sixNEightWheelerCapacity === 0 ? (
                          <span className="text-[10px] text-neutral-400">N/A</span>
                        ) : (
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold border ${sixStyle.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${sixStyle.dot}`} />
                            {lot.sixNEightWheelerAvailable}
                          </span>
                        )}
                      </td>

                      {/* Differently Abled */}
                      <td className="py-2.5 sm:py-3 px-2 text-center border-l border-neutral-200 tabular-nums">
                        {lot.hTwoWheelerCapacity > 0 ? (
                          <span className="text-emerald-700 font-medium">
                            {lot.hTwoWheelerAvailable} / {lot.hTwoWheelerCapacity}
                          </span>
                        ) : (
                          <span className="text-[10px] text-neutral-400">N/A</span>
                        )}
                      </td>
                      <td className="py-2.5 sm:py-3 px-2 text-center tabular-nums">
                        {lot.hFourWheelerCapacity > 0 ? (
                          <span className="text-emerald-700 font-medium">
                            {lot.hFourWheelerAvailable} / {lot.hFourWheelerCapacity}
                          </span>
                        ) : (
                          <span className="text-[10px] text-neutral-400">N/A</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* VIEW MODE 2: INTERACTIVE STATION CARDS GRID                               */}
      {/* ========================================================================= */}
      {viewMode === 'grid' && (
        <section className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
          {/* Responsive Station Toolbar */}
          <div className="p-3.5 sm:p-5 border-b border-neutral-200 space-y-3.5">
            {/* Header row */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-neutral-950">
                    Station Parking Lots
                  </h3>
                  <span className="text-xs text-neutral-500">
                    · {stationsList.length} {stationsList.length === 1 ? 'station' : 'stations'}
                  </span>
                </div>
              </div>
            </div>

            {/* Corridor Switcher: 3 equal columns on mobile, inline-flex on sm+ */}
            <div className="grid grid-cols-3 sm:inline-flex bg-slate-100 sm:bg-neutral-100 p-1 rounded-2xl sm:rounded-lg border border-slate-200/80 sm:border-neutral-200/80 text-xs w-full sm:w-auto">
              {LINES.map(line => (
                <button
                  key={line.id}
                  onClick={() => {
                    setActiveLine(line.id);
                    setSelectedStationName(null);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-md font-semibold sm:font-medium transition-all text-center ${
                    activeLine === line.id
                      ? 'bg-emerald-600 text-white sm:bg-white sm:text-neutral-950 shadow-xs sm:shadow-2xs'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${line.dotClass}`} />
                  <span className="hidden sm:inline">{line.label}</span>
                  <span className="sm:hidden font-semibold">{line.shortLabel}</span>
                </button>
              ))}
            </div>

            {/* Filter Controls: Search full-width on mobile, paired dropdowns side-by-side */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search station in corridor..."
                  value={stationSearch}
                  onChange={e => setStationSearch(e.target.value)}
                  className="w-full text-xs pl-9 pr-8 py-2 sm:py-1.5 rounded-md border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-hidden focus:border-neutral-400 transition-colors"
                />
                {stationSearch && (
                  <button
                    type="button"
                    onClick={() => setStationSearch('')}
                    aria-label="Clear station search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-neutral-400 hover:text-neutral-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Dropdowns */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
                <select
                  value={vehicleFilter}
                  onChange={e => setVehicleFilter(e.target.value)}
                  className="w-full sm:w-auto text-xs px-2.5 py-2 sm:py-1.5 rounded-md border border-neutral-200 bg-white text-neutral-700 font-medium focus:outline-hidden focus:border-neutral-400 transition-colors"
                >
                  <option value="all">All Vehicles</option>
                  <option value="bike">Has Two-Wheelers</option>
                  <option value="car">Has Four-Wheelers</option>
                  <option value="ev">EV Charging Active</option>
                </select>

                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="w-full sm:w-auto text-xs px-2.5 py-2 sm:py-1.5 rounded-md border border-neutral-200 bg-white text-neutral-700 font-medium focus:outline-hidden focus:border-neutral-400 transition-colors"
                >
                  <option value="sequence">Corridor Order</option>
                  <option value="highest">Highest Volume</option>
                  <option value="lowest">Lowest Volume</option>
                </select>
              </div>
            </div>
          </div>

          {/* Station Grid */}
          <div className="p-3.5 sm:p-5">
            {stationsList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {stationsList.map(station => {
                  const hasFacility = station.hasParkingFacility && station.totalCapacity > 0;
                  return (
                    <div
                      key={station.name}
                      onClick={() => hasFacility && setSelectedStationName(station.name)}
                      className={`group relative rounded-2xl sm:rounded-lg border p-4 sm:p-4.5 transition-all duration-150 shadow-[0_3px_14px_rgba(15,23,42,0.04)] sm:shadow-none ${
                        hasFacility ? 'cursor-pointer hover:shadow-md' : 'bg-slate-50/60'
                      } ${
                        selectedStationName === station.name
                          ? 'border-blue-600 sm:border-neutral-900 bg-blue-50/40 sm:bg-neutral-50/60 ring-1 ring-blue-600 sm:ring-neutral-900'
                          : 'border-slate-200/80 sm:border-neutral-200 bg-white hover:border-neutral-300'
                      }`}
                    >
                      {/* Top Row: Name & Status */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${activeLineMeta.dotClass}`} />
                          <span className="font-semibold text-xs text-neutral-900 truncate" title={station.name}>
                            {station.name}
                          </span>
                          {hasFacility && station.lots && station.lots.length > 1 && (
                            <span className="flex-shrink-0 text-[10px] font-semibold bg-neutral-100 text-neutral-600 px-1.5 py-0.2 rounded border border-neutral-200">
                              {station.lots.length} lots
                            </span>
                          )}
                        </div>

                        <span
                          className={`flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10.5px] sm:text-[11px] font-medium border ${station.statusBadgeClass}`}
                        >
                          {hasFacility ? (
                            <span className={`w-1.5 h-1.5 rounded-full ${station.statusDotClass}`} />
                          ) : (
                            <Ban className="w-3 h-3 text-red-500 flex-shrink-0" />
                          )}
                          {station.occupancyStatus}
                        </span>
                      </div>

                      {hasFacility ? (
                        <>
                          {/* Main Metric Count */}
                          <div className="mt-3 flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xl sm:text-2xl font-bold text-neutral-950 tabular-nums tracking-tight">
                                {station.availableSlots !== null ? station.availableSlots.toLocaleString('en-IN') : 0}
                                <span className="text-xs font-medium text-emerald-700 ml-1.5">
                                  free bays
                                </span>
                              </div>
                              <div className="text-[11px] text-neutral-500 mt-0.5 tabular-nums truncate">
                                <span>{station.totalOccupied.toLocaleString('en-IN')} / {station.totalCapacity.toLocaleString('en-IN')} occupied</span>
                                <span className="text-neutral-400 mx-1">·</span>
                                <span>{station.total.toLocaleString('en-IN')} day entries</span>
                              </div>
                            </div>

                            <div className="text-right flex-shrink-0">
                              <span className="text-[10.5px] sm:text-[11px] font-medium text-neutral-500 bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-100">
                                {formatShare(station.total, totalVehicles)} of line
                              </span>
                            </div>
                          </div>

                          {/* Two-Wheeler and Four-Wheeler Breakdown Chips */}
                          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                            <div className="p-2 sm:p-2.5 rounded-lg bg-neutral-50 border border-neutral-150">
                              <div className="flex items-center justify-between text-neutral-500 text-[11px]">
                                <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
                                  <Bike className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                                  Bikes
                                </span>
                                <span className="font-semibold text-neutral-900 tabular-nums">
                                  {station.capacity?.bikeCapacity > 0
                                    ? `${station.capacity.bikeOccupied ?? station.bikeCount} occ`
                                    : `${station.bikeCount}`}
                                </span>
                              </div>
                              {station.capacity?.bikeCapacity > 0 ? (
                                <div className="mt-1 text-[10.5px] tabular-nums flex items-center justify-between text-neutral-500">
                                  <span>Cap {station.capacity.bikeCapacity}</span>
                                  <span className={station.capacity.bikeAvailable > 0 ? 'text-emerald-700 font-semibold' : 'text-red-600 font-semibold'}>
                                    {station.capacity.bikeAvailable} free
                                  </span>
                                </div>
                              ) : (
                                <div className="mt-1 text-[10px] text-neutral-400 font-medium truncate">
                                  Facility Not Available
                                </div>
                              )}
                            </div>

                            <div className="p-2 sm:p-2.5 rounded-lg bg-neutral-50 border border-neutral-150">
                              <div className="flex items-center justify-between text-neutral-500 text-[11px]">
                                <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
                                  <Car className="w-3.5 h-3.5 text-violet-600 flex-shrink-0" />
                                  Cars
                                </span>
                                <span className="font-semibold text-neutral-900 tabular-nums">
                                  {station.capacity?.carCapacity > 0
                                    ? `${station.capacity.carOccupied ?? station.carCount} occ`
                                    : `${station.carCount}`}
                                </span>
                              </div>
                              {station.capacity?.carCapacity > 0 ? (
                                <div className="mt-1 text-[10.5px] tabular-nums flex items-center justify-between text-neutral-500">
                                  <span>Cap {station.capacity.carCapacity}</span>
                                  <span className={station.capacity.carAvailable > 0 ? 'text-emerald-700 font-semibold' : 'text-red-600 font-semibold'}>
                                    {station.capacity.carAvailable} free
                                  </span>
                                </div>
                              ) : (
                                <div className="mt-1 text-[10px] text-neutral-400 font-medium truncate">
                                  Facility Not Available
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Footer Mix Bar & Detail action */}
                          <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2 text-neutral-500 tabular-nums">
                              {station.evCount > 0 ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                  <BatteryCharging className="w-3.5 h-3.5 flex-shrink-0" />
                                  {station.evCount} EV Charging
                                </span>
                              ) : (
                                <span className="text-neutral-400">EV Not Available</span>
                              )}
                            </div>

                            <span className="inline-flex items-center gap-0.5 font-medium text-neutral-700 group-hover:text-neutral-950">
                              Inspect Lots
                              <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </>
                      ) : (
                        /* Same Card Frame with Ban Icon side-by-side when Parking Facility Not Available */
                        <div className="mt-4 flex flex-col justify-between gap-3">
                          <div className="flex items-center gap-3 rounded-xl bg-neutral-50 border border-neutral-200/80 p-3.5">
                            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-red-500 flex items-center justify-center flex-shrink-0">
                              <Ban className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-[13px] font-bold text-neutral-800">
                                Parking Facility Not Available
                              </div>
                              <div className="text-[11px] text-neutral-500 mt-0.5">
                                No CMRL bike or car parking lot at this station
                              </div>
                            </div>
                          </div>

                          <div className="pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
                            <span className="inline-flex items-center gap-1">
                              <Ban className="w-3 h-3 text-red-500" />
                              0 parking bays
                            </span>
                            <span>Walk / Feeder drop-off only</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-neutral-400">
                {isLoading ? 'Loading station parking lots...' : 'No stations match the selected filters'}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* STATION DETAIL SLIDE-OVER DRAWER (FULL SCREEN ON MOBILE)                 */}
      {/* ========================================================================= */}
      {selectedStation && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="station-drawer-title"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-neutral-950/40 backdrop-blur-[2px] transition-opacity"
            onClick={() => setSelectedStationName(null)}
          />

          {/* Panel */}
          <div className="relative z-10 w-full max-w-full sm:max-w-lg bg-white h-full shadow-2xl border-l border-neutral-200 flex flex-col">
            {/* Drawer Header */}
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-neutral-200 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-1">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${activeLineMeta.dotClass}`} />
                  <span className="truncate">{activeLineMeta.label}</span>
                  <span>·</span>
                  <span className="tabular-nums flex-shrink-0">
                    Rank #{selectedStation.lineRank} of {selectedStation.lineCount}
                  </span>
                </div>
                <h3
                  id="station-drawer-title"
                  className="text-base font-semibold text-neutral-950 truncate"
                >
                  {selectedStation.name}
                </h3>
              </div>

              <button
                onClick={() => setSelectedStationName(null)}
                aria-label="Close station details"
                className="p-1.5 rounded-md text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 sm:w-4 sm:h-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-28 sm:pb-8 space-y-4 sm:space-y-6 custom-scrollbar">
              {/* Official Slot Capacity Summary */}
              {selectedStation.totalCapacity !== null && selectedStation.totalCapacity > 0 ? (
                <div className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-neutral-900">
                      Official CMRL Slot Capacity & Availability
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border ${selectedStation.statusBadgeClass}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${selectedStation.statusDotClass}`} />
                      {selectedStation.occupancyStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-white rounded-md border border-neutral-200 p-2 sm:p-2.5">
                      <div className="text-[11px] text-neutral-500">Total Bays</div>
                      <div className="mt-1 text-base sm:text-lg font-semibold text-neutral-950 tabular-nums">
                        {selectedStation.totalCapacity.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="bg-white rounded-md border border-neutral-200 p-2 sm:p-2.5">
                      <div className="text-[11px] text-neutral-500">Occupied</div>
                      <div className="mt-1 text-base sm:text-lg font-semibold text-neutral-950 tabular-nums">
                        {selectedStation.totalOccupied.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="bg-white rounded-md border border-emerald-200 p-2 sm:p-2.5">
                      <div className="text-[11px] text-emerald-700 font-medium">Free Bays</div>
                      <div className="mt-1 text-base sm:text-lg font-semibold text-emerald-700 tabular-nums">
                        {selectedStation.availableSlots !== null
                          ? selectedStation.availableSlots.toLocaleString('en-IN')
                          : '0'}
                      </div>
                    </div>
                  </div>

                  {selectedStation.utilizationPct !== null && (
                    <div className="mt-3.5">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-neutral-500">Physical Lot Occupancy</span>
                        <span className="font-semibold text-neutral-900 tabular-nums">
                          {selectedStation.utilizationPct.toFixed(1)}% occupied
                        </span>
                      </div>
                      <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            selectedStation.utilizationPct >= 85
                              ? 'bg-red-600'
                              : selectedStation.utilizationPct >= 60
                              ? 'bg-amber-500'
                              : 'bg-emerald-600'
                          }`}
                          style={{ width: `${selectedStation.utilizationPct}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {selectedStation.availableSlots === 0 && (
                    <SystemMessage
                      variant="error"
                      fill
                      className="mt-3.5 shadow-2xs"
                    >
                      Lot At Maximum Capacity: 0 parking bays available at this station. Boom barrier access is currently held until parked vehicles exit.
                    </SystemMessage>
                  )}
                </div>
              ) : (
                <div className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-neutral-900">
                        Live Passenger Telemetry
                      </div>
                      <div className="mt-1 text-xl font-bold text-neutral-950 tabular-nums">
                        {selectedStation.total.toLocaleString('en-IN')} drop-offs
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-neutral-200 text-neutral-600 font-medium">
                      No Parking Bay Facility
                    </span>
                  </div>
                </div>
              )}

              {/* Physical Parking Lots Breakdown (If multi-lot station) */}
              {selectedStation.lots && selectedStation.lots.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h4 className="text-xs font-semibold text-neutral-950 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-blue-600" />
                      Physical Parking Lots ({selectedStation.lots.length} designated areas)
                    </h4>
                  </div>

                  <div className="rounded-lg border border-neutral-200 divide-y divide-neutral-200 bg-white overflow-hidden text-xs">
                    {selectedStation.lots.map((lot, idx) => {
                      const twoStyle = getStatusStyle(lot.twoWheelerBg, lot.twoWheelerCapacity, lot.twoWheelerAvailable);
                      const fourStyle = getStatusStyle(lot.threeNFourWheelerBg, lot.threeNFourWheelerCapacity, lot.threeNFourWheelerAvailable);

                      return (
                        <div key={`${lot.parkingAreaName}-${idx}`} className="p-3 sm:p-3.5 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-neutral-900 font-mono text-[12px] bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200 truncate">
                              {lot.parkingAreaName}
                            </span>
                            <span className="text-[11px] text-neutral-500 tabular-nums flex-shrink-0">
                              {(lot.twoWheelerAvailable + lot.threeNFourWheelerAvailable + lot.sixNEightWheelerAvailable)} free bays
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                            {/* Lot 2W */}
                            <div className="p-2 rounded bg-neutral-50 border border-neutral-100 flex items-center justify-between">
                              <span className="text-neutral-600">Two-Wheelers</span>
                              {lot.twoWheelerCapacity > 0 ? (
                                <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-semibold border ${twoStyle.badge}`}>
                                  {lot.twoWheelerAvailable} free / {lot.twoWheelerCapacity}
                                </span>
                              ) : (
                                <span className="text-neutral-400">N/A</span>
                              )}
                            </div>

                            {/* Lot 4W */}
                            <div className="p-2 rounded bg-neutral-50 border border-neutral-100 flex items-center justify-between">
                              <span className="text-neutral-600">Cars (3/4W)</span>
                              {lot.threeNFourWheelerCapacity > 0 ? (
                                <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded font-semibold border ${fourStyle.badge}`}>
                                  {lot.threeNFourWheelerAvailable} free / {lot.threeNFourWheelerCapacity}
                                </span>
                              ) : (
                                <span className="text-neutral-400">N/A</span>
                              )}
                            </div>
                          </div>

                          {(lot.hTwoWheelerCapacity > 0 || lot.hFourWheelerCapacity > 0) && (
                            <div className="text-[11px] text-emerald-700 bg-emerald-50/60 px-2 py-1 rounded border border-emerald-100 flex items-center justify-between">
                              <span>Differently Abled:</span>
                              <span className="font-semibold tabular-nums">
                                {lot.hTwoWheelerAvailable + lot.hFourWheelerAvailable} free of {lot.hTwoWheelerCapacity + lot.hFourWheelerCapacity} bays
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Verified Vehicle Breakdown Table (NO FAKE DATA) */}
              <div>
                <h4 className="text-xs font-semibold text-neutral-950 mb-2.5">
                  Vehicle Type Breakdown & Facility Status
                </h4>

                <div className="rounded-lg border border-neutral-200 divide-y divide-neutral-200/80 text-xs bg-white">
                  {/* Two-Wheelers */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                      <span className="font-medium">Two-Wheelers (Bikes & Scooters)</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      {selectedStation.capacity?.bikeCapacity > 0 ? (
                        <>
                          <span className="font-semibold text-neutral-950">
                            {selectedStation.capacity.bikeOccupied} occupied
                          </span>
                          <span className="text-[11px] text-neutral-500">
                            / {selectedStation.capacity.bikeCapacity} bays (<span className="text-emerald-700 font-semibold">{selectedStation.capacity.bikeAvailable} free</span>)
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-neutral-950">
                            {selectedStation.bikeCount.toLocaleString('en-IN')} parked
                          </span>
                          <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                            Facility Not Available
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Four-Wheelers */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-violet-600 flex-shrink-0" />
                      <span className="font-medium">Four-Wheelers (Cars)</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      {selectedStation.capacity?.carCapacity > 0 ? (
                        <>
                          <span className="font-semibold text-neutral-950">
                            {selectedStation.capacity.carOccupied} occupied
                          </span>
                          <span className="text-[11px] text-neutral-500">
                            / {selectedStation.capacity.carCapacity} bays (<span className="text-emerald-700 font-semibold">{selectedStation.capacity.carAvailable} free</span>)
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="font-semibold text-neutral-950">
                            {selectedStation.carCount.toLocaleString('en-IN')} parked
                          </span>
                          <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                            Facility Not Available
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Six / Eight Wheelers */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-amber-600 flex-shrink-0" />
                      <span className="font-medium">Six / Eight Wheelers (Commercial)</span>
                    </div>
                    <div className="tabular-nums">
                      {selectedStation.capacity?.sixCapacity > 0 ? (
                        <span className="font-semibold text-neutral-950">
                          {selectedStation.capacity.sixCapacity} bays designated
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                          Facility Not Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Differently Abled Parking */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 flex-shrink-0" />
                      <span className="font-medium">Differently Abled Reserved Bays</span>
                    </div>
                    <div className="tabular-nums">
                      {(selectedStation.capacity?.hTwoCapacity > 0 || selectedStation.capacity?.hFourCapacity > 0) ? (
                        <span className="text-emerald-700 font-semibold">
                          {(selectedStation.capacity.hTwoCapacity || 0) + (selectedStation.capacity.hFourCapacity || 0)} bays reserved
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                          Facility Not Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* EV Two-Wheelers */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                      <span className="font-medium">EV Two-Wheelers Charging</span>
                    </div>
                    <div className="tabular-nums">
                      {selectedStation.eTwoCount > 0 ? (
                        <span className="font-semibold text-neutral-950">
                          {selectedStation.eTwoCount.toLocaleString('en-IN')} charging
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                          Facility Not Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* EV Four-Wheelers */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-teal-600 flex-shrink-0" />
                      <span className="font-medium">EV Four-Wheelers Charging</span>
                    </div>
                    <div className="tabular-nums">
                      {selectedStation.eFourCount > 0 ? (
                        <span className="font-semibold text-neutral-950">
                          {selectedStation.eFourCount.toLocaleString('en-IN')} charging
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                          Facility Not Available
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Pass Vehicles */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                    <div className="flex items-center gap-2 text-neutral-800">
                      <span className="w-2 h-2 rounded-full bg-neutral-500 flex-shrink-0" />
                      <span className="font-medium">Monthly / Periodical Pass Vehicles</span>
                    </div>
                    <div className="tabular-nums">
                      {selectedStation.passCount > 0 ? (
                        <span className="font-semibold text-neutral-950">
                          {selectedStation.passCount.toLocaleString('en-IN')} vehicles
                        </span>
                      ) : (
                        <span className="text-[11px] text-neutral-400 font-medium bg-neutral-100 px-1.5 py-0.5 rounded">
                          Facility Not Available
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Station Context */}
              <div>
                <h4 className="text-xs font-semibold text-neutral-950 mb-2.5">
                  Corridor Context
                </h4>
                <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs">
                  <div className="p-2.5 sm:p-3 rounded-md border border-neutral-200 bg-neutral-50/50">
                    <div className="text-[11px] text-neutral-500">Corridor Rank</div>
                    <div className="mt-1 text-base font-semibold text-neutral-950 tabular-nums">
                      #{selectedStation.lineRank}{' '}
                      <span className="text-xs font-normal text-neutral-500">
                        of {selectedStation.lineCount}
                      </span>
                    </div>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-md border border-neutral-200 bg-neutral-50/50">
                    <div className="text-[11px] text-neutral-500">Line Volume Share</div>
                    <div className="mt-1 text-base font-semibold text-neutral-950 tabular-nums">
                      {selectedStation.lineSharePct.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 border-t border-neutral-200 bg-neutral-50/60 flex items-center justify-between text-xs">
              <span className="text-neutral-500 font-medium truncate mr-2">
                Official CMRL API Feed · Zero synthetic values
              </span>
              <button
                onClick={() => setSelectedStationName(null)}
                className="px-3 py-1.5 rounded-md border border-neutral-200 bg-white text-neutral-800 font-medium hover:bg-neutral-100 transition-colors flex-shrink-0"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
