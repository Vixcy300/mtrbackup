import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Home,
  Check,
  X,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { SystemMessage } from '@/components/ui/system-message';
import { METRO_LINES_GEO, getISTDateTimeParts, getLiveCorridorStatus } from '../data/chennaiMetroGeo';
import { submitCrowdReport, fetchRecentCrowdReports, supabase } from '../services/api';
import {
  STATION_FACILITIES_METADATA,
  getStationDetails,
  calculatePlatformCrowd
} from '../data/stationInformationData';

// Official CMRL standard station amenities (including all amenities from official CMRL portal & screenshots)
const OFFICIAL_FACILITY_KEYS = [
  { key: 'firstAid', label: 'First Aid Box' },
  { key: 'cctv', label: 'CCTV Surveillance' },
  { key: 'restroom', label: 'Rest Room' },
  { key: 'drinkingWater', label: 'Drinking Water' },
  { key: 'fireAlarm', label: 'Fire Alarm' },
  { key: 'liftEscalator', label: 'Lift / Escalator' },
  { key: 'emergencyExit', label: 'Emergency Exit' },
  { key: 'differentlyAbledParking', label: 'Differently Abled Parking' },
  { key: 'emergencyStopPlunger', label: 'Emergency Stop Plunger' },
  { key: 'pids', label: 'Passenger Information Display System' },
  { key: 'platformScreenDoor', label: 'Platform Screen Door' },
  { key: 'customerCare', label: 'Customer Care Office' },
  { key: 'wheelchair', label: 'Wheel Chair' },
  { key: 'firemenEntry', label: 'Firemen Entry' },
  { key: 'securityCheck', label: 'Security Check' },
  { key: 'differentlyAbledTicketCounter', label: 'Differently Abled Ticket Counter' },
  { key: 'evCharging', label: 'EV Charging Points' },
  { key: 'luggageRamp', label: 'Luggage Ramp' },
  { key: 'feedingRoom', label: 'Feeding Room' },
  { key: 'shops', label: 'PD Shops (Food / Restaurant)' },
  { key: 'atm', label: 'ATM' }
];

const SECTION_TABS = [
  { id: 'sec-entrances', label: 'Entrances' },
  { id: 'sec-platforms', label: 'Platforms' },
  { id: 'sec-lifts', label: 'Lift & Escalators' },
  { id: 'sec-facilities', label: 'Station Facilities' },
  { id: 'sec-lastmile', label: 'Last Mile Connectivity' },
  { id: 'sec-parking', label: 'Parking Location & Capacity' },
  { id: 'sec-emergency', label: 'Emergency Facilities' }
];

const LINE_META = {
  all: { label: 'All Corridors', short: 'All', color: '#0F172A', activeBg: 'bg-slate-900 text-white' },
  '01': { label: 'Blue Line (Line 01)', short: 'Blue Line', color: '#0014E6', activeBg: 'bg-[#0014E6] text-white' },
  '02': { label: 'Green Line (Line 02)', short: 'Green Line', color: '#059669', activeBg: 'bg-emerald-600 text-white' },
  '04': { label: 'Yellow Line (Corridor 04)', short: 'Yellow Line', color: '#D97706', activeBg: 'bg-amber-600 text-white' }
};

const THIN_SCROLLBAR =
  '[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-neutral-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-neutral-300';

const HIDE_SCROLLBAR =
  '[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden';

function slugifyStation(name = '') {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const STATION_ALIASES = {
  thiruvotriyur: 'thiruvottiyur',
  thiruvottriyur: 'thiruvottiyur',
  thiruvotriyurtheradi: 'thiruvottiyurtheradi',
  thiruvottriyurtheradi: 'thiruvottiyurtheradi',
  thiyagarayacollege: 'sirtheagarayacollege',
  pachaiappascollege: 'pachaiyappascollege',
  thousandlight: 'thousandlights',
  central: 'puratchithalaivardrmgramachandrancentral',
  cmbt: 'puratchithalaividrjjayalalithaacmbt',
  alandur: 'arignarannaalandur',
  chennaiairport: 'chennaiinternationalairport',
  kilpauk: 'kilpaukmedicalcollege',
  iyappanthangal: 'iyyappanthangal',
  iyyapanthangal: 'iyyappanthangal',
  newwashermenpet: 'newwashermenpet'
};

function normalizeName(str = '') {
  let clean = str
    .toLowerCase()
    .replace(/\bmetro\b/g, '')
    .replace(/\bstation\b/g, '')
    .replace(/[^a-z0-9]/g, '');

  if (STATION_ALIASES[clean]) return STATION_ALIASES[clean];
  clean = clean
    .replace('thiruvottriyur', 'thiruvottiyur')
    .replace('thiruvotriyur', 'thiruvottiyur')
    .replace('pachaiappas', 'pachaiyappas')
    .replace('iyyapanthangal', 'iyyappanthangal')
    .replace('iyappanthangal', 'iyyappanthangal');
  return STATION_ALIASES[clean] || clean;
}

function getMapsSearchUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${query}, Chennai`
  )}`;
}

/* ============================================================================
   Official CMRL-Style Signage & Facility Vector Icons
   ============================================================================ */

function CmrlWheelchairIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="#4F5BD5" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="14" cy="7" r="2.2" />
      <path d="M14 10v7h6.5l2.5 6h2" />
      <path d="M14 13.5h5" />
      <path d="M11 15.5a5.5 5.5 0 1 0 7.6 6.2" />
    </svg>
  );
}

function CmrlParkingSignIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className}>
      <rect x="4" y="4" width="24" height="24" rx="3" stroke="#4F5BD5" strokeWidth="1.75" />
      <path
        d="M12.5 22V10h4.5a3.5 3.5 0 0 1 0 7h-4.5"
        stroke="#4F5BD5"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CmrlStairsIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="#374151" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="7.5" r="2" />
      <path d="M11 11.5l-2 4.5 2.5 1.5v4" />
      <path d="M11.5 11.5l3 2.5 2-1" />
      <path d="M14 25h4v-4h4v-4h4v-3" />
      <path d="M20 9l4-3m0 0v3.5m0-3.5h-3.5" />
    </svg>
  );
}

function CmrlLiftIcon({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="#374151" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M13 6l1.5-2 1.5 2M18 4l1.5 2 1.5-2" />
      <rect x="7" y="9" width="18" height="17" rx="1.5" />
      <circle cx="12.5" cy="14" r="1.4" />
      <path d="M11 23v-5.5h3V23" />
      <circle cx="19" cy="14" r="1.4" />
      <path d="M17.5 23v-5.5h3V23" />
    </svg>
  );
}

function AccessibilityTooltipCell({ active, label, children }) {
  if (!active) {
    return (
      <div className="flex items-center justify-center">
        <span className="text-neutral-300 text-base select-none" aria-label={`${label} not available`}>
          -
        </span>
      </div>
    );
  }

  return (
    <div className="relative group flex items-center justify-center">
      <button
        type="button"
        aria-label={label}
        className="p-2 rounded-[4px] hover:bg-[#EEF3FC] focus:bg-[#EEF3FC] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#0014E6]/30 cursor-pointer"
      >
        {children}
      </button>

      {/* Instant Custom Hover Tooltip */}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded bg-neutral-900 text-white text-xs font-medium whitespace-nowrap opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150 shadow-md z-30"
      >
        {label}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-900" />
      </div>
    </div>
  );
}

function CmrlTrainTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#1DA1E6] text-white flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="7" y="5" width="18" height="18" rx="3.5" />
        <path d="M7 15h18" />
        <path d="M16 5v10" />
        <circle cx="11.5" cy="19" r="1.2" fill="currentColor" />
        <circle cx="20.5" cy="19" r="1.2" fill="currentColor" />
        <path d="M11 23l-2.5 4M21 23l2.5 4M9.5 26h13" />
      </svg>
    </div>
  );
}

function CmrlBicycleTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#0014E6] text-white flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="9.5" cy="21" r="4.5" />
        <circle cx="22.5" cy="21" r="4.5" />
        <path d="M9.5 21l4.5-8h6l2.5 8M14 13l-1.5-3h-2M19.5 10h2.5l.5 3M14 13l3 8h-7.5" />
      </svg>
    </div>
  );
}

function CmrlBusTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#0014E6] text-white flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="7" y="5" width="18" height="18" rx="2.5" />
        <path d="M7 15h18M7 9h18" />
        <circle cx="11" cy="19" r="1.1" fill="currentColor" />
        <circle cx="21" cy="19" r="1.1" fill="currentColor" />
        <path d="M10 23v2.5M22 23v2.5M5 11v4M27 11v4" />
      </svg>
    </div>
  );
}

function CmrlCarOutlineIcon({ className = 'w-12 h-10' }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" stroke="#182C9B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 21l3.5-9.5A3 3 0 0 1 13.3 9.5h15.4a3 3 0 0 1 2.8 2L35 21" />
      <path d="M5 21h36a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2z" />
      <circle cx="12" cy="28" r="3.5" fill="#F2F6FC" />
      <circle cx="34" cy="28" r="3.5" fill="#F2F6FC" />
      <path d="M11 16h24" />
    </svg>
  );
}

function CmrlMotorbikeOutlineIcon({ className = 'w-12 h-10' }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" stroke="#182C9B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="11" cy="24" r="6" />
      <circle cx="37" cy="24" r="6" />
      <path d="M11 24l6-10h9l4 6h7" />
      <path d="M17 14l-2-4h-3M26 14l4-5h4l3 15" />
      <path d="M21 24h9" />
    </svg>
  );
}

function CmrlCycleOutlineIcon({ className = 'w-12 h-10' }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" stroke="#182C9B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="23" r="6.5" />
      <circle cx="36" cy="23" r="6.5" />
      <path d="M12 23l8-12h10l6 12M20 11l-2-4h-3M29 7h4l3 16M20 11l5 12H12" />
    </svg>
  );
}

function CmrlHospitalTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#C81414] text-white flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="16" cy="10" r="4.5" />
        <path d="M16 8v4M14 10h4" />
        <path d="M5 17v9M27 20v6M5 22h22M5 19h10a2 2 0 0 1 2 2v1H5v-3z" />
      </svg>
    </div>
  );
}

function CmrlPoliceTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#162A9B] text-white flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M10 10l6-3 6 3-1 3H11l-1-3z" />
        <path d="M12 13v2a4 4 0 0 0 8 0v-2" />
        <path d="M8 26v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3" />
        <path d="M16 19v7" />
      </svg>
    </div>
  );
}

function CmrlFireTileIcon() {
  return (
    <div className="w-12 h-12 rounded-md bg-[#FFD400] text-neutral-950 flex items-center justify-center flex-shrink-0">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M16 5l9 3.5v7.5c0 5.5-3.8 9.2-9 11-5.2-1.8-9-5.5-9-11V8.5L16 5z" />
        <path d="M16 11c1.8 2 3 3.8 3 5.7a3 3 0 1 1-6 0c0-1.2.6-2.3 1.3-3.2.2 1 .8 1.5 1.3 1.5.2-1.4.4-2.8.4-4z" />
      </svg>
    </div>
  );
}

function SectionHeading({ title, right }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
      <div className="flex items-center gap-3">
        <span className="w-1 h-6 bg-[#0014E6] flex-shrink-0" />
        <h2 className="text-lg sm:text-[20px] font-medium text-neutral-900 tracking-tight">
          {title}
        </h2>
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}

/* ============================================================================
   Main Component
   ============================================================================ */

export default function StationInformationView({
  stationData,
  stationDeltas = null,
  hourlyData,
  phpdtData,
  parkingCapacity = {},
  parkingAvailability = [],
  dateIndex = 0,
  initialStationSlug = null,
  onSelectStationSlug = null
}) {
  const [selectedLineFilter, setSelectedLineFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStationKey, setSelectedStationKey] = useState('vadapalani');
  const [facilityFilter, setFacilityFilter] = useState('all'); // 'all' | 'available' | 'unavailable'
  const [activeSection, setActiveSection] = useState('sec-entrances');
  const [crowdReportStatus, setCrowdReportStatus] = useState({});
  const [liveCrowdReports, setLiveCrowdReports] = useState([]);

  const handleReportCrowd = async (platformNumber, level, label) => {
    const sKey = activeStationInfo.key || activeStationInfo.id || selectedStationKey;
    const res = await submitCrowdReport({
      stationKey: sKey,
      stationName: activeStationInfo.name,
      platformNumber,
      crowdLevel: level
    });

    if (res.ok) {
      setCrowdReportStatus(prev => ({
        ...prev,
        [platformNumber]: { ok: true, text: `Reported: ${label}` }
      }));
      if (res.report) {
        setLiveCrowdReports(prev => [res.report, ...prev]);
      }
    } else {
      setCrowdReportStatus(prev => ({
        ...prev,
        [platformNumber]: { ok: false, text: res.error || 'Could not submit report.' }
      }));
    }
  };

  // Build line-by-line station arrays so every corridor shows its full route
  const stationsByLine = useMemo(() => {
    const mapLine = (stations, line, lineName, lineColor) =>
      (stations || []).map((st, idx) => ({
        id: st.id,
        key: slugifyStation(st.name),
        name: st.name,
        stopNumber: idx + 1,
        line,
        lineName,
        lineColor,
        type: st.type || 'Elevated',
        isInterchange: Boolean(st.interchange && st.interchange.length > 1),
        landmarks: st.landmarks || []
      }));

    const line01 = mapLine(METRO_LINES_GEO.line1?.stations, '01', 'Blue Line (Line 01)', '#0014E6');
    const line02 = mapLine(METRO_LINES_GEO.line2?.stations, '02', 'Green Line (Line 02)', '#059669');
    const line04 = mapLine(METRO_LINES_GEO.line4?.stations, '04', 'Yellow Line (Corridor 04)', '#D97706');

    const seen = new Set();
    const all = [];
    [...line01, ...line02, ...line04].forEach(st => {
      if (!seen.has(st.key)) {
        seen.add(st.key);
        all.push(st);
      }
    });

    return { all, '01': line01, '02': line02, '04': line04 };
  }, []);

  const allNormalizedStationNames = useMemo(() => {
    const set = new Set();
    stationsByLine.all.forEach(st => set.add(normalizeName(st.name)));
    return set;
  }, [stationsByLine]);

  // Strict lookup map for live daily entry counts (sums interchange lines like Central, Alandur, Vadapalani)
  const entriesByNormalizedName = useMemo(() => {
    const map = new Map();
    if (!Array.isArray(stationData)) return map;

    stationData.forEach(lineObj => {
      const cats = lineObj.categories || [];
      const data = lineObj.series?.[0]?.data || [];
      cats.forEach((cat, idx) => {
        const clean = normalizeName(cat);
        if (clean) {
          map.set(clean, (map.get(clean) || 0) + (Number(data[idx]) || 0));
        }
      });
    });
    return map;
  }, [stationData]);

  const getQuickEntryCount = (stationName) => {
    const clean = normalizeName(stationName);
    if (!clean || entriesByNormalizedName.size === 0) return null;

    if (entriesByNormalizedName.has(clean)) {
      return entriesByNormalizedName.get(clean);
    }

    for (const [k, v] of entriesByNormalizedName.entries()) {
      if (allNormalizedStationNames.has(k) && k !== clean) continue;
      if ((k.length >= 5 && clean.includes(k)) || (clean.length >= 5 && k.includes(clean))) {
        const hasDistinctToken =
          clean.includes('depot') !== k.includes('depot') ||
          clean.includes('theradi') !== k.includes('theradi');
        if (!hasDistinctToken) return v;
      }
    }
    return null;
  };

  // Stations currently visible in the right-side rail & mobile dropdown
  const corridorStations = stationsByLine[selectedLineFilter] || stationsByLine.all;

  const filteredStations = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return corridorStations;
    return corridorStations.filter(
      st =>
        st.name.toLowerCase().includes(q) ||
        (st.id && st.id.toLowerCase().includes(q)) ||
        st.landmarks.some(l => l.toLowerCase().includes(q))
    );
  }, [corridorStations, searchQuery]);

  const handleSelectLine = (lineId) => {
    setSelectedLineFilter(lineId);
    setSearchQuery('');
    const nextList = stationsByLine[lineId] || stationsByLine.all;
    const stillExists = nextList.some(st => st.key === selectedStationKey);
    if (!stillExists && nextList.length > 0) {
      setSelectedStationKey(nextList[0].key);
    }
  };

  // Sync initial / URL station slug (/stations/:slug)
  useEffect(() => {
    if (!initialStationSlug) return;
    const cleanSlug = initialStationSlug.toLowerCase();
    const matched = stationsByLine.all.find(st => {
      const info = STATION_FACILITIES_METADATA[st.key] || getStationDetails(st.name, st.line);
      return (
        st.key === cleanSlug ||
        (info?.slug && info.slug.toLowerCase() === cleanSlug) ||
        (info?.id && info.id.toLowerCase() === cleanSlug)
      );
    });
    if (matched) {
      setSelectedStationKey(matched.key);
    } else if (STATION_FACILITIES_METADATA[cleanSlug]) {
      setSelectedStationKey(cleanSlug);
    }
  }, [initialStationSlug, stationsByLine.all]);

  const handleSelectStation = (stationKey) => {
    setSelectedStationKey(stationKey);
    if (onSelectStationSlug) {
      const found = stationsByLine.all.find(st => st.key === stationKey);
      const info = STATION_FACILITIES_METADATA[stationKey] || (found ? getStationDetails(found.name, found.line) : null);
      const slug = info?.slug || stationKey;
      onSelectStationSlug(slug);
    }
    const headerEl = document.getElementById('sec-header');
    if (headerEl && window.innerWidth < 1024) {
      headerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentIdxInCorridor = corridorStations.findIndex(s => s.key === selectedStationKey);
  const prevStation = currentIdxInCorridor > 0 ? corridorStations[currentIdxInCorridor - 1] : null;
  const nextStation =
    currentIdxInCorridor >= 0 && currentIdxInCorridor < corridorStations.length - 1
      ? corridorStations[currentIdxInCorridor + 1]
      : null;

  // Active station full details
  const activeStationInfo = useMemo(() => {
    if (STATION_FACILITIES_METADATA[selectedStationKey]) {
      return STATION_FACILITIES_METADATA[selectedStationKey];
    }
    const found =
      corridorStations.find(s => s.key === selectedStationKey) ||
      stationsByLine.all.find(s => s.key === selectedStationKey);
    if (found) {
      return getStationDetails(found.name, found.line);
    }
    return STATION_FACILITIES_METADATA['vadapalani'];
  }, [selectedStationKey, corridorStations, stationsByLine]);

  // Fetch & subscribe to real-time commuter crowd reports for the selected station
  useEffect(() => {
    const sKey = activeStationInfo.key || activeStationInfo.id || selectedStationKey;
    let isMounted = true;
    setCrowdReportStatus({});

    fetchRecentCrowdReports(sKey, 60).then(rows => {
      if (isMounted) setLiveCrowdReports(rows);
    });

    const channel = supabase
      .channel(`crowd-reports-${sKey}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'cmrl_crowd_reports',
          filter: `station_key=eq.${sKey}`
        },
        payload => {
          if (payload?.new && isMounted) {
            setLiveCrowdReports(prev => {
              if (prev.some(r => r.id && r.id === payload.new.id)) return prev;
              return [payload.new, ...prev];
            });
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, [activeStationInfo.key, activeStationInfo.id, selectedStationKey]);

  // Extract live telemetry & calculate platform crowd with Little's law
  const stationTelemetryStats = useMemo(() => {
    // 1. Total cumulative entries recorded across all stations in the network so far today
    let systemCumulativeTotal = 0;
    if (Array.isArray(stationData)) {
      stationData.forEach(lineObj => {
        (lineObj.series?.[0]?.data || []).forEach(val => {
          systemCumulativeTotal += (val || 0);
        });
      });
    }

    // 2. This station's cumulative entries recorded so far today (strictly from live telemetry)
    const liveEntries = getQuickEntryCount(activeStationInfo.name);
    const hasLiveData = typeof liveEntries === 'number' && liveEntries >= 0;
    const totalEntries = hasLiveData ? liveEntries : 0;
    const sNameLower = activeStationInfo.name.toLowerCase();

    // 2b. Phase 2: Check for exact 15-minute empirical gate delta (only for Today / live)
    let exactDeltaInfo = null;
    if (dateIndex === 0 && stationDeltas && typeof stationDeltas === 'object') {
      const targetNorm = normalizeName(activeStationInfo.name);
      for (const [k, d] of Object.entries(stationDeltas)) {
        if (normalizeName(d?.stationName || k) === targetNorm) {
          exactDeltaInfo = d;
          break;
        }
      }
    }

    // 3. Station's relative share of network passenger volume (0 if no live data)
    const stationShare = systemCumulativeTotal > 0 && totalEntries > 0
      ? totalEntries / systemCumulativeTotal
      : 0;

    // 4. Current IST hour & operating hours check from official CMRL timetable
    const now = new Date();
    const istParts = getISTDateTimeParts(now);
    const currentHour = istParts.hour;
    const currentMinute = istParts.minute;
    const istDayOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(istParts.weekdayShort);
    let currentHourSystemInflow = 0;

    // Check whether at least one corridor serving this station is open right now (for Today)
    const lineLabel = String(activeStationInfo.line || '').toLowerCase();
    const corridorKeys = [];
    if (lineLabel.includes('blue')) corridorKeys.push('blue');
    if (lineLabel.includes('green')) corridorKeys.push('green');
    if (lineLabel.includes('yellow')) corridorKeys.push('yellow');
    if (corridorKeys.length === 0) corridorKeys.push('blue');

    const corridorStatuses = corridorKeys.map(k => getLiveCorridorStatus(k, null, now));
    const anyCorridorOpen = corridorStatuses.some(s => s.isOpen);
    const primaryClosedStatus = corridorStatuses[0];
    const isStationClosedNow = dateIndex === 0 && !anyCorridorOpen;

    if (hourlyData?.series?.[0]?.data?.length) {
      const dataArr = hourlyData.series[0].data;
      const cats = hourlyData.categories || [];
      let hourIndex = cats.findIndex(c => {
        const m = String(c).match(/T(\d{2}):/);
        return m && parseInt(m[1], 10) === currentHour;
      });
      if (hourIndex === -1) {
        hourIndex = Math.min(Math.max(0, currentHour), dataArr.length - 1);
      }

      const rawCurrent = dataArr[hourIndex] || 0;
      const prevHourVal = hourIndex > 0 ? (dataArr[hourIndex - 1] || 0) : rawCurrent;

      // If early in the hour (< 20 mins) or current hour bucket just rolled over with near-zero count,
      // use the latest complete hour to avoid false zero drops
      if (dateIndex === 0 && ((currentMinute < 20 && hourIndex > 0) || (rawCurrent < 100 && prevHourVal > 300))) {
        currentHourSystemInflow = prevHourVal;
      } else if (dateIndex === 0 && currentMinute < 50 && rawCurrent > 0) {
        currentHourSystemInflow = Math.round(rawCurrent * (60 / Math.max(20, currentMinute)));
      } else {
        currentHourSystemInflow = rawCurrent || prevHourVal;
      }
    }

    // Station's actual hourly inflow rate:
    // If exact 15-minute gate delta is available, use it directly (Phase 2)!
    // Otherwise fallback to corridor scaling:
    let stationHourlyInflow = 0;
    if (exactDeltaInfo && exactDeltaInfo.hourlyRate > 0) {
      stationHourlyInflow = exactDeltaInfo.hourlyRate;
    } else if (hasLiveData && currentHourSystemInflow > 0 && stationShare > 0) {
      stationHourlyInflow = Math.round(currentHourSystemInflow * stationShare);
    } else if (hasLiveData && totalEntries > 0) {
      stationHourlyInflow = Math.round(totalEntries * 0.07);
    }

    // Detect terminal stations and interchange hubs
    const isTerminal =
      sNameLower.includes('depot') ||
      sNameLower.includes('airport') ||
      sNameLower.includes('st. thomas mount') ||
      sNameLower.includes('poonamallee') ||
      sNameLower.includes('madhavaram');

    const isInterchange = Boolean(
      activeStationInfo.isInterchange ||
      sNameLower.includes('central') ||
      sNameLower.includes('alandur') ||
      sNameLower.includes('vadapalani')
    );

    const openCorridorStatus = corridorStatuses.find(s => s.isOpen && s.headwayMin);
    const crowdEst = calculatePlatformCrowd({
      stationName: activeStationInfo.name,
      stationTotalEntries: isStationClosedNow ? 0 : totalEntries,
      stationHourlyInflowRate: isStationClosedNow ? 0 : stationHourlyInflow,
      trainHeadwayMinutes: openCorridorStatus?.headwayMin || null,
      isTerminal,
      isInterchange,
      hourOfDay: currentHour,
      dayOfWeek: istDayOfWeek >= 0 ? istDayOfWeek : now.getDay(),
      isClosed: isStationClosedNow,
      closedLabel: primaryClosedStatus?.frequency || 'Closed · Opens 05:00 AM'
    });

    return {
      hasLiveData,
      dailyEntries: totalEntries,
      exactDeltaInfo,
      crowdEst
    };
  }, [activeStationInfo, entriesByNormalizedName, hourlyData, stationData, stationDeltas, dateIndex]);

  // Live parking capacity lookup
  const stationParking = useMemo(() => {
    const sName = activeStationInfo.name;
    const sKey = activeStationInfo.id;
    for (const [key, val] of Object.entries(parkingCapacity)) {
      if (
        key.toLowerCase() === sName.toLowerCase() ||
        key.toLowerCase().includes(sKey) ||
        sName.toLowerCase().includes(key.toLowerCase())
      ) {
        return val;
      }
    }
    return null;
  }, [activeStationInfo, parkingCapacity]);

  // Facilities summary & filtering
  const facilityItems = useMemo(() => {
    return OFFICIAL_FACILITY_KEYS.map(item => {
      const facility = activeStationInfo.facilities?.[item.key] || {
        available: true,
        note: ''
      };
      const isAvail = facility.available !== false;
      const noteText =
        facility.note &&
        facility.note !== 'Standard facility available' &&
        facility.note !== 'Operational & Accessible' &&
        facility.note !== 'Not Available'
          ? facility.note
          : '';
      return { ...item, isAvail, noteText };
    });
  }, [activeStationInfo]);

  const availableFacilityCount = useMemo(
    () => facilityItems.filter(f => f.isAvail).length,
    [facilityItems]
  );

  const visibleFacilities = useMemo(() => {
    if (facilityFilter === 'available') return facilityItems.filter(f => f.isAvail);
    if (facilityFilter === 'unavailable') return facilityItems.filter(f => !f.isAvail);
    return facilityItems;
  }, [facilityItems, facilityFilter]);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const parseLandmarks = (gate) => {
    const raw = [gate.name, gate.landmarks].filter(Boolean).join(', ');
    const parts = raw
      .split(/[,•|;]+/)
      .map(s => s.trim())
      .filter(Boolean);
    return Array.from(new Set(parts));
  };

  const entranceNamesWithParking = useMemo(() => {
    const gates = (activeStationInfo.entrances || [])
      .filter(g => g.parking)
      .map(g => g.id);
    return gates.length > 0 ? `${gates.join(' & ')} Entrances` : 'Station Parking Area';
  }, [activeStationInfo]);

  const activeLineMeta = LINE_META[selectedLineFilter] || LINE_META.all;
  const isSingleLineRail = selectedLineFilter !== 'all' && !searchQuery.trim();

  return (
    /* Expands smoothly on desktop screens (up to 1600px) while staying 100% responsive on mobile */
    <div className="w-full lg:w-[min(calc(100vw-4rem),1600px)] lg:relative lg:left-1/2 lg:-translate-x-1/2 pb-20 space-y-5 text-neutral-900">
      {/* =====================================================================
          TOP CORRIDOR SELECTOR BAR
         ===================================================================== */}
      <div className="bg-white border border-slate-200/80 sm:border-neutral-200 rounded-2xl sm:rounded-[4px] px-3.5 sm:px-6 py-3.5 space-y-3 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Corridor Filter Tabs - Mobile Responsive Pill Group */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2 w-full lg:w-auto">
            {[
              { id: 'all', name: 'All Stations', short: 'All', count: stationsByLine.all.length },
              { id: '01', name: 'Blue Line', short: 'Blue Line', count: stationsByLine['01'].length },
              { id: '02', name: 'Green Line', short: 'Green Line', count: stationsByLine['02'].length },
              { id: '04', name: 'Yellow Line', short: 'Yellow Line', count: stationsByLine['04'].length }
            ].map(tab => {
              const meta = LINE_META[tab.id];
              const isSelected = selectedLineFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleSelectLine(tab.id)}
                  className={`flex items-center justify-between sm:justify-start gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all border shadow-2xs active:scale-98 ${
                    isSelected
                      ? `${meta.activeBg} border-transparent shadow-xs ring-2 ring-offset-1 ${
                          tab.id === '01'
                            ? 'ring-[#0014E6]/40'
                            : tab.id === '02'
                            ? 'ring-emerald-600/40'
                            : tab.id === '04'
                            ? 'ring-amber-600/40'
                            : 'ring-slate-900/30'
                        }`
                      : 'bg-white text-neutral-700 border-neutral-200/90 hover:bg-neutral-50 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    {tab.id !== 'all' && (
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: isSelected ? '#FFFFFF' : meta.color }}
                      />
                    )}
                    <span className="truncate">{tab.name}</span>
                  </div>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold tabular-nums ml-auto sm:ml-1 ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile / Tablet Quick Station Dropdown (Desktop uses expanded right sidebar) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 lg:hidden w-full lg:w-auto">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Filter stations..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-hidden focus:border-[#0014E6] shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {selectedLineFilter === 'all' && !searchQuery.trim() ? (
              <select
                aria-label="Select Metro Station"
                value={selectedStationKey}
                onChange={e => handleSelectStation(e.target.value)}
                className="py-2.5 px-3 text-sm font-semibold border border-neutral-300 rounded-lg bg-white text-neutral-900 focus:outline-hidden focus:border-[#0014E6] shadow-2xs sm:w-72"
              >
                <optgroup label="Blue Line (26 Stations)">
                  {stationsByLine['01'].map(st => (
                    <option key={`opt-01-${st.key}`} value={st.key}>
                      {st.stopNumber}. {st.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Green Line (17 Stations)">
                  {stationsByLine['02'].map(st => (
                    <option key={`opt-02-${st.key}`} value={st.key}>
                      {st.stopNumber}. {st.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Yellow Line (10 Stations)">
                  {stationsByLine['04'].map(st => (
                    <option key={`opt-04-${st.key}`} value={st.key}>
                      {st.stopNumber}. {st.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            ) : (
              <select
                aria-label="Select Metro Station"
                value={filteredStations.some(s => s.key === selectedStationKey) ? selectedStationKey : ''}
                onChange={e => {
                  if (e.target.value) handleSelectStation(e.target.value);
                }}
                className="py-2.5 px-3 text-sm font-semibold border border-neutral-300 rounded-lg bg-white text-neutral-900 focus:outline-hidden focus:border-[#0014E6] shadow-2xs sm:w-72"
              >
                {!filteredStations.some(s => s.key === selectedStationKey) && (
                  <option value="" disabled>
                    {filteredStations.length === 0
                      ? 'No matching station'
                      : `Select station (${filteredStations.length} ${filteredStations.length === 1 ? 'match' : 'matches'})`}
                  </option>
                )}
                {filteredStations.map((st, i) => (
                  <option key={st.key} value={st.key}>
                    {st.stopNumber || i + 1}. {st.name}
                  </option>
                ))}
              </select>
            )}

            {/* Instant 1-tap search results on mobile/tablet when typing */}
            {searchQuery.trim() && (
              <div className="sm:hidden rounded-lg border border-blue-200 bg-white divide-y divide-neutral-100 shadow-xs overflow-hidden max-h-52 overflow-y-auto">
                {filteredStations.length > 0 ? (
                  filteredStations.map((st, i) => {
                    const isSel = st.key === selectedStationKey;
                    return (
                      <button
                        key={`quick-${st.key}`}
                        type="button"
                        onClick={() => {
                          handleSelectStation(st.key);
                          setSearchQuery('');
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm transition-colors ${
                          isSel
                            ? 'bg-blue-50 text-[#0014E6] font-bold'
                            : 'text-neutral-900 hover:bg-slate-50 font-medium'
                        }`}
                      >
                        <span className="truncate">
                          {st.stopNumber || i + 1}. {st.name}
                        </span>
                        <span className="text-[11px] font-semibold text-neutral-500 flex-shrink-0">
                          {st.line}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <div className="px-3 py-2.5 text-xs text-neutral-500">
                    No matching stations for &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* =====================================================================
          EXPANDED TWO-COLUMN WORKSPACE: WIDE STATION SHEET + 360px RIGHT RAIL
         ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_360px] gap-6 items-start">
        {/* LEFT MAIN COLUMN: Official CMRL Station Information Sheet */}
        <div className="bg-white border border-neutral-200 rounded-[4px] px-5 sm:px-8 xl:px-10 py-6 sm:py-8 space-y-10 min-w-0">
          {/* Top Section Navigation Bar (Fits cleanly on 1 line on desktop, smooth scroll on mobile) */}
          <nav
            aria-label="Station information sections"
            className={`flex items-center overflow-x-auto bg-white border border-neutral-200 shadow-xs rounded-[4px] divide-x divide-neutral-200 ${HIDE_SCROLLBAR}`}
          >
            <button
              onClick={() => scrollToSection('sec-header')}
              aria-label="Station top"
              className="px-3.5 py-3 text-neutral-800 hover:bg-[#F2F6FC] hover:text-[#0014E6] transition-colors flex-shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>
            {SECTION_TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => scrollToSection(tab.id)}
                className={`px-3 xl:px-4 py-3 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors flex-1 text-center ${
                  activeSection === tab.id
                    ? 'bg-[#F2F6FC] text-[#0014E6]'
                    : 'text-neutral-800 hover:bg-[#F2F6FC] hover:text-[#0014E6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Station Title & Summary Header */}
          <div id="sec-header" className="pb-6 border-b border-neutral-200 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-sm">
                  <span
                    className="px-2.5 py-0.5 rounded-[3px] text-white text-xs font-semibold"
                    style={{ backgroundColor: activeStationInfo.lineColor || '#0014E6' }}
                  >
                    {activeStationInfo.lineName}
                  </span>
                  <span className="text-neutral-500">
                    Code: <strong className="text-neutral-900">{activeStationInfo.code}</strong>
                  </span>
                  {activeStationInfo.phone && (
                    <>
                      <span className="text-neutral-300">|</span>
                      <span className="text-neutral-500">
                        Phone: <a href={`tel:${activeStationInfo.phone.replace(/\s+/g, '')}`} className="text-neutral-900 font-medium hover:text-[#0014E6]">{activeStationInfo.phone}</a>
                      </span>
                    </>
                  )}
                  <span className="text-neutral-300">|</span>
                  <span className="text-neutral-600 capitalize">
                    {activeStationInfo.type} Station
                  </span>
                </div>

                {activeStationInfo.interchange && (
                  <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-[#EEF3FC] text-[#0014E6] text-xs font-semibold">
                    <span>Interchange:</span>
                    <span>{activeStationInfo.interchange}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 mt-2.5">
                  <h1 className="text-2xl sm:text-3xl font-semibold text-neutral-950 tracking-tight">
                    {activeStationInfo.name}
                  </h1>
                  <a
                    href={getMapsSearchUrl(`${activeStationInfo.name} Metro Station`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0014E6] hover:underline underline-offset-4"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://chennaimetrorail.org/station-information/${activeStationInfo.slug || activeStationInfo.id}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-[4px] border border-emerald-200 hover:bg-emerald-100 transition-colors"
                    title="View official CMRL station page"
                  >
                    <span>Official CMRL Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {activeStationInfo.tamilName && (
                  <p className="text-base text-neutral-600 mt-0.5 font-tamil">
                    {activeStationInfo.tamilName}
                  </p>
                )}

                {activeStationInfo.layout && (
                  <p className="text-sm text-neutral-600 mt-1.5 max-w-3xl">
                    {activeStationInfo.layout}
                  </p>
                )}
              </div>

              {/* Daily Telemetry Summary Box */}
              <div className="flex items-center gap-6 bg-[#F2F6FC] border border-blue-100 rounded-[4px] px-5 py-3.5 flex-shrink-0 tabular-nums">
                <div>
                  <div className="text-xs text-neutral-600">
                    {dateIndex === 0 ? "Today's Entries" : "Yesterday's Entries"}
                  </div>
                  <div className="text-xl font-bold text-neutral-950 mt-0.5">
                    {stationTelemetryStats.hasLiveData
                      ? stationTelemetryStats.dailyEntries.toLocaleString('en-IN')
                      : 'No live data'}
                  </div>
                </div>
                <div className="h-9 w-px bg-blue-200" />
                <div>
                  <div className="text-xs text-neutral-600">
                    {stationTelemetryStats.crowdEst.isClosed ? 'Station Status' : 'Estimated Waiting'}
                  </div>
                  <div className={`text-xl font-bold mt-0.5 ${stationTelemetryStats.crowdEst.isClosed ? 'text-amber-700' : 'text-[#0014E6]'}`}>
                    {stationTelemetryStats.crowdEst.isClosed
                      ? 'Metro Closed'
                      : stationTelemetryStats.hasLiveData && stationTelemetryStats.crowdEst.hasLiveData
                        ? stationTelemetryStats.crowdEst.rangeText
                        : 'No live data'}
                  </div>
                </div>
              </div>
            </div>

            {/* Previous / Next Stop Stepper */}
            {(prevStation || nextStation) && (
              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-4 text-sm">
                <button
                  disabled={!prevStation}
                  onClick={() => prevStation && handleSelectStation(prevStation.key)}
                  className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-[#0014E6] font-medium disabled:opacity-35 disabled:pointer-events-none transition-colors truncate"
                >
                  <ChevronLeft className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">
                    {prevStation ? prevStation.name : 'Start of Line'}
                  </span>
                </button>

                <button
                  disabled={!nextStation}
                  onClick={() => nextStation && handleSelectStation(nextStation.key)}
                  className="inline-flex items-center gap-1.5 text-neutral-700 hover:text-[#0014E6] font-medium disabled:opacity-35 disabled:pointer-events-none transition-colors truncate"
                >
                  <span className="truncate">
                    {nextStation ? nextStation.name : 'End of Line'}
                  </span>
                  <ChevronRight className="w-4 h-4 flex-shrink-0" />
                </button>
              </div>
            )}
          </div>

          {/* =================================================================
              1. ENTRANCES & ACCESSIBILITIES
             ================================================================= */}
          <section id="sec-entrances">
            <div className="bg-[#EEF3FC] px-4 py-3 grid grid-cols-1 md:grid-cols-12 items-center text-base font-medium text-neutral-900">
              <div className="md:col-span-6">Entrances</div>
              <div className="hidden md:block md:col-span-6 text-center">Accessibilities</div>
            </div>

            <div className="divide-y divide-neutral-200">
              {activeStationInfo.entrances?.map(gate => {
                const landmarkList = parseLandmarks(gate);
                return (
                  <div
                    key={gate.id}
                    className="py-6 px-2 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
                  >
                    <div className="md:col-span-6 space-y-3">
                      <span className="inline-flex items-center justify-center min-w-[42px] h-10 px-3 rounded-[4px] bg-[#0014E6] text-white text-sm font-bold whitespace-nowrap tracking-wide">
                        {gate.id}
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-neutral-700">
                        {landmarkList.map((lm, i) => (
                          <div key={i} className="flex items-start gap-1.5">
                            <span className="text-neutral-500 font-semibold leading-5">»</span>
                            <span className="leading-5">{lm}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-6 grid grid-cols-4 items-center justify-items-center gap-2 pt-2 md:pt-0">
                      <AccessibilityTooltipCell
                        active={Boolean(gate.wheelchair)}
                        label="Wheelchair Accessible"
                      >
                        <CmrlWheelchairIcon />
                      </AccessibilityTooltipCell>

                      <AccessibilityTooltipCell
                        active={Boolean(gate.parking)}
                        label="Station Parking"
                      >
                        <CmrlParkingSignIcon />
                      </AccessibilityTooltipCell>

                      <AccessibilityTooltipCell
                        active={Boolean(gate.escalator)}
                        label="Escalator / Stairs"
                      >
                        <CmrlStairsIcon />
                      </AccessibilityTooltipCell>

                      <AccessibilityTooltipCell
                        active={Boolean(gate.lift)}
                        label="Lift / Elevator"
                      >
                        <CmrlLiftIcon />
                      </AccessibilityTooltipCell>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              2. PLATFORMS & LIVE WAITING CROWD
             ================================================================= */}
          <section id="sec-platforms">
            <SectionHeading
              title="Platforms"
              right={
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-600">
                  <Clock className={`w-4 h-4 ${stationTelemetryStats.crowdEst.isClosed ? 'text-amber-600' : 'text-[#0014E6]'}`} />
                  {stationTelemetryStats.crowdEst.isClosed ? (
                    <span>Service Status: <strong className="text-amber-700">{stationTelemetryStats.crowdEst.scheduleType}</strong></span>
                  ) : (
                    <>
                      <span>Train Frequency: <strong className="text-neutral-900">Every {stationTelemetryStats.crowdEst.headwayMinutes} mins</strong></span>
                      <span className="hidden sm:inline text-neutral-400">({stationTelemetryStats.crowdEst.scheduleType})</span>
                    </>
                  )}
                </span>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activeStationInfo.platforms?.map((p, idx) => {
                const crowdData =
                  idx === 0
                    ? stationTelemetryStats.crowdEst.platform1
                    : stationTelemetryStats.crowdEst.platform2;

                const barColor =
                  stationTelemetryStats.crowdEst.isClosed
                    ? '#64748B'
                    : crowdData.avgCount > 60
                    ? '#DC2626'
                    : crowdData.avgCount > 35
                    ? '#D97706'
                    : '#16A34A';

                return (
                  <div key={p.number} className="space-y-4">
                    <div className="flex items-start gap-4">
                      <CmrlTrainTileIcon />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-[15px] font-semibold text-neutral-950">
                            Platform No {p.number}
                          </h3>
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-[3px] border"
                            style={{
                              color: barColor,
                              borderColor: barColor,
                              backgroundColor: '#FFFFFF'
                            }}
                          >
                            {crowdData.density.shortLabel}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 mt-0.5 leading-relaxed">
                          {p.direction}
                        </p>
                        <div className="text-xs text-neutral-500 mt-1">
                          {p.level} · {p.screenDoors}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white md:bg-[#F2F6FC] border border-slate-200/80 md:border-blue-100 rounded-2xl md:rounded-[4px] p-4 space-y-2.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] md:shadow-none">
                      <div className="flex items-baseline justify-between gap-2 tabular-nums">
                        <div>
                          <span className="text-sm font-semibold text-neutral-800">
                            Estimated Waiting
                          </span>
                          <div className="text-[11px] text-neutral-500 mt-0.5">
                            {stationTelemetryStats.crowdEst.isClosed
                              ? 'Metro service closed overnight · Platforms inactive'
                              : crowdData.density?.shortLabel !== 'No Data'
                              ? `Avg ~${crowdData.avgCount} · Peak ~${crowdData.peakCount} before train arrival`
                              : 'Live turnstile telemetry not reported'}
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-xl font-bold ${stationTelemetryStats.crowdEst.isClosed ? 'text-amber-700' : 'text-neutral-950'}`}>
                            {crowdData.rangeText}
                          </span>
                          {crowdData.rangeText !== 'No live data' && crowdData.rangeText !== 'Metro Closed' && (
                            <span className="text-xs text-neutral-600 ml-1">people</span>
                          )}
                        </div>
                      </div>

                      <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${crowdData.density?.barPct || 0}%`,
                            backgroundColor: barColor
                          }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-xs text-neutral-600">
                        <span>{crowdData.density?.label || 'Live telemetry pending'}</span>
                        <span>
                          {stationTelemetryStats.crowdEst.isClosed
                            ? stationTelemetryStats.crowdEst.scheduleType
                            : `Timetable Headway: ~${stationTelemetryStats.crowdEst.headwayMinutes} mins`}
                        </span>
                      </div>

                      {p.destinations?.length > 0 && (
                        <div className="pt-2 border-t border-blue-200/70 flex flex-wrap items-center gap-1.5 text-xs text-neutral-700">
                          {p.destinations.map((dest, dIdx) => (
                            <React.Fragment key={dest}>
                              <span className="font-medium">{dest}</span>
                              {dIdx < p.destinations.length - 1 && (
                                <ArrowRight className="w-3 h-3 text-neutral-400 flex-shrink-0" />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}

                      {/* Anonymous Ground-Truth Platform Crowd Report */}
                      {(() => {
                        const platReports = liveCrowdReports.filter(r => Number(r.platform_number) === Number(p.number));
                        const latestReport = platReports[0];
                        const levelMeta = {
                          plenty_of_space: { label: 'Space', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                          normal: { label: 'Normal', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
                          crowded: { label: 'Busy', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
                          packed: { label: 'Packed', badge: 'bg-rose-50 text-rose-700 border-rose-200' }
                        };
                        const latestMeta = latestReport ? (levelMeta[latestReport.crowd_level] || levelMeta.normal) : null;
                        const statusObj = crowdReportStatus[p.number];

                        return (
                          <div className="pt-2.5 border-t border-blue-200/60 space-y-2">
                            <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-600">
                              <span className="font-medium text-neutral-700">Are you on this platform?</span>
                              {latestMeta ? (
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-semibold ${latestMeta.badge}`}>
                                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                                  Live: {latestMeta.label} ({platReports.length})
                                </span>
                              ) : (
                                <span className="text-[10px] text-neutral-400">Live commuter feedback</span>
                              )}
                            </div>

                            {statusObj ? (
                              <div
                                className={`text-[11px] rounded-lg px-2.5 py-1.5 flex items-center justify-between border ${
                                  statusObj.ok
                                    ? 'text-emerald-800 bg-emerald-50/80 border-emerald-200/70'
                                    : 'text-amber-800 bg-amber-50/80 border-amber-200/70'
                                }`}
                              >
                                <span>{statusObj.text}</span>
                                <span className="text-[10px] font-semibold">
                                  {statusObj.ok ? 'Live Updated' : 'Notice'}
                                </span>
                              </div>
                            ) : (
                              <div className="grid grid-cols-4 gap-1.5">
                                {[
                                  { id: 'plenty_of_space', label: 'Space', dot: 'bg-emerald-500', title: 'Plenty of space' },
                                  { id: 'normal', label: 'Normal', dot: 'bg-blue-500', title: 'Normal steady flow' },
                                  { id: 'crowded', label: 'Busy', dot: 'bg-amber-500', title: 'Crowded platform' },
                                  { id: 'packed', label: 'Packed', dot: 'bg-red-500', title: 'Very crowded rush' }
                                ].map(opt => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => handleReportCrowd(p.number, opt.id, opt.title)}
                                    className="flex items-center justify-center gap-1 px-1 py-2 sm:py-1.5 text-[11px] font-medium text-neutral-700 bg-white hover:bg-neutral-100 active:scale-95 border border-neutral-200/80 rounded-xl sm:rounded transition-all shadow-2xs"
                                    title={`Report: ${opt.title}`}
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${opt.dot}`} />
                                    <span className="truncate">{opt.label}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Station Platform Alerts via SystemMessage */}
            <div className="mt-5 space-y-2.5">
              {stationTelemetryStats.crowdEst.isClosed ? (
                <SystemMessage variant="action" className="bg-amber-50/70 border-amber-200 text-amber-900 shadow-2xs">
                  Metro Service Closed (Overnight Hours): Passenger trains are not operating right now ({stationTelemetryStats.crowdEst.scheduleType}). Switch the date selector to Yesterday to inspect the last completed service day.
                </SystemMessage>
              ) : !stationTelemetryStats.hasLiveData || !stationTelemetryStats.crowdEst.hasLiveData ? (
                <SystemMessage variant="action" className="bg-slate-50 border-slate-200 text-slate-700 shadow-2xs">
                  Live Turnstile Telemetry Pending: Crowd estimates will activate once gate entries are published by CMRL for this station. Timetable frequency: Every ~{stationTelemetryStats.crowdEst.headwayMinutes} mins ({stationTelemetryStats.crowdEst.scheduleType}).
                </SystemMessage>
              ) : stationTelemetryStats.crowdEst.isPeakHour ||
                stationTelemetryStats.crowdEst.platform1.avgCount > 45 ||
                stationTelemetryStats.crowdEst.platform2.avgCount > 45 ? (
                <SystemMessage variant="warning" fill className="shadow-2xs">
                  Peak Commuter Rush Detected: Heavy accumulation on platform gates (~
                  {stationTelemetryStats.crowdEst.rangeText} passengers waiting across
                  platforms). Please allow passengers to deboard before boarding the coaches.
                </SystemMessage>
              ) : (
                <SystemMessage
                  variant="action"
                  className="bg-emerald-50/50 border-emerald-200 text-emerald-900 shadow-2xs"
                >
                  Optimal Platform Flow: Passenger flow is running smoothly with steady{' '}
                  {stationTelemetryStats.crowdEst.headwayMinutes}-minute train frequency. Low dwell
                  intervals observed.
                </SystemMessage>
              )}

              {activeStationInfo.facilities?.platformScreenDoor?.available === false ? (
                <SystemMessage variant="error" fill className="shadow-2xs">
                  Platform Edge Caution: Platform Screen Doors (PSD) are not installed at this
                  elevated station. Commuters must remain behind the yellow tactile safety strip
                  until the train has come to a complete halt.
                </SystemMessage>
              ) : (
                <SystemMessage
                  variant="action"
                  className="bg-slate-50 border-slate-200 text-slate-800 shadow-2xs"
                >
                  Platform Screen Doors (PSD) Active: Automated edge gates synchronize with train
                  arrivals. Stand clear of closing automated glass doors.
                </SystemMessage>
              )}
            </div>
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              3. LIFT & ESCALATORS TABLE
             ================================================================= */}
          <section id="sec-lifts">
            <SectionHeading title="Lift & Escalators" />

            <div className="overflow-x-auto border border-neutral-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0014E6] text-white font-semibold">
                    <th className="py-3 px-4 border-r border-blue-500/40 w-1/4">Name</th>
                    <th className="py-3 px-4 border-r border-blue-500/40 w-1/2">Floor</th>
                    <th className="py-3 px-4 w-1/4">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {activeStationInfo.liftsAndEscalators?.length > 0 ? (
                    activeStationInfo.liftsAndEscalators.map((item, idx) => (
                      <tr
                        key={idx}
                        className={idx % 2 === 0 ? 'bg-neutral-100/80' : 'bg-white'}
                      >
                        <td className="py-3 px-4 text-neutral-900 border-r border-neutral-200">
                          {item.name}
                        </td>
                        <td className="py-3 px-4 text-neutral-800 border-r border-neutral-200">
                          {item.floor}
                        </td>
                        <td className="py-3 px-4 text-neutral-800">
                          {item.location || '-'}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={3} className="py-6 text-center text-neutral-500">
                        No lift or escalator records available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              4. STATION FACILITIES
             ================================================================= */}
          <section id="sec-facilities">
            <SectionHeading
              title="Station Facilities"
              right={
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-neutral-600 tabular-nums">
                    {availableFacilityCount} / {facilityItems.length} Available
                  </span>
                  <div className="inline-flex border border-neutral-300 rounded-[4px] overflow-hidden divide-x divide-neutral-300 text-xs">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'available', label: 'Available' },
                      { id: 'unavailable', label: 'Not Available' }
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setFacilityFilter(f.id)}
                        className={`px-2.5 py-1 font-medium transition-colors ${
                          facilityFilter === f.id
                            ? 'bg-[#0014E6] text-white'
                            : 'bg-white text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {visibleFacilities.length > 0 ? (
                visibleFacilities.map(item => (
                  <div
                    key={item.key}
                    className={`relative bg-white rounded-[4px] border p-4 pr-11 min-h-[92px] overflow-hidden ${
                      item.isAvail ? 'border-[#229A22]' : 'border-[#D92D20]'
                    }`}
                  >
                    <div
                      className={`absolute top-0 right-0 w-9 h-9 ${
                        item.isAvail ? 'bg-[#229A22]' : 'bg-[#D92D20]'
                      }`}
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                      aria-hidden="true"
                    />
                    <div className="absolute top-1 right-1 text-white" aria-hidden="true">
                      {item.isAvail ? (
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      ) : (
                        <X className="w-3.5 h-3.5 stroke-[3]" />
                      )}
                    </div>

                    <div className="text-[14px] font-semibold text-neutral-900 leading-snug">
                      {item.label}
                    </div>
                    {item.noteText && (
                      <p className="mt-2 text-[13px] text-neutral-600 leading-snug">
                        {item.noteText}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-full py-6 text-center text-sm text-neutral-500">
                  No facilities match this filter.
                </div>
              )}
            </div>
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              5. LAST MILE CONNECTIVITY
             ================================================================= */}
          <section id="sec-lastmile">
            <SectionHeading title="Last Mile Connectivity" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <CmrlBicycleTileIcon />
                <div>
                  <h3 className="text-[15px] font-semibold text-neutral-900">
                    Bicycle Facility
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    {activeStationInfo.lastMile?.bicycleFacility ? 'Yes' : 'No'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <CmrlBusTileIcon />
                <div>
                  <h3 className="text-[15px] font-semibold text-neutral-900">
                    MTC Small Buses
                  </h3>
                  <p className="mt-1 text-sm text-neutral-700">
                    {typeof activeStationInfo.lastMile?.mtcSmallBuses === 'string'
                      ? `Yes (${activeStationInfo.lastMile.mtcSmallBuses})`
                      : activeStationInfo.lastMile?.mtcSmallBuses
                      ? 'Yes'
                      : 'No'}
                  </p>
                </div>
              </div>
            </div>

            {(activeStationInfo.lastMile?.suburbanRail ||
              activeStationInfo.lastMile?.feederServices) && (
              <div className="mt-5 pt-4 border-t border-neutral-100 space-y-1.5 text-sm text-neutral-700">
                {activeStationInfo.lastMile?.suburbanRail && (
                  <div>
                    » <strong>Suburban Rail:</strong> {activeStationInfo.lastMile.suburbanRail}
                  </div>
                )}
                {activeStationInfo.lastMile?.feederServices && (
                  <div>
                    » <strong>Feeder Services:</strong> {activeStationInfo.lastMile.feederServices}
                  </div>
                )}
              </div>
            )}
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              6. PARKING LOCATION & CAPACITY
             ================================================================= */}
          <section
            id="sec-parking"
            className="bg-[#F2F6FC] rounded-[4px] px-6 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-[20px] font-medium text-neutral-900">
                Parking Location & Capacity
              </h2>
              <p className="text-sm text-neutral-700">
                CMRL Parking : {entranceNamesWithParking}
              </p>
              <p className="text-xs text-neutral-500">
                Payment: Singara Chennai NCMC / Fastag / QR
              </p>
              {stationParking && (
                <div className="pt-1 text-sm font-medium text-[#0014E6] tabular-nums">
                  Live Availability: {stationParking.availableSlots} free of{' '}
                  {stationParking.totalCapacity} total bays
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-6 sm:gap-10 text-center flex-shrink-0 tabular-nums">
              <div className="flex flex-col items-center">
                <CmrlCarOutlineIcon />
                <div className="mt-2 text-sm font-bold text-neutral-900">
                  ({stationParking ? stationParking.carCapacity ?? 0 : '—'})
                </div>
                <div className="text-xs text-neutral-600 mt-0.5">
                  {stationParking ? `${stationParking.carAvailable} free` : 'Cars'}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <CmrlMotorbikeOutlineIcon />
                <div className="mt-2 text-sm font-bold text-neutral-900">
                  ({stationParking ? stationParking.bikeCapacity ?? 0 : '—'})
                </div>
                <div className="text-xs text-neutral-600 mt-0.5">
                  {stationParking ? `${stationParking.bikeAvailable} free` : 'Two-Wheelers'}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <CmrlCycleOutlineIcon />
                <div className="mt-2 text-sm font-bold text-neutral-900">
                  ({stationParking ? stationParking.cycleCapacity ?? 0 : '—'})
                </div>
                <div className="text-xs text-neutral-600 mt-0.5">Bicycles</div>
              </div>
            </div>
          </section>

          <hr className="border-neutral-200" />

          {/* =================================================================
              7. EMERGENCY FACILITIES
             ================================================================= */}
          <section id="sec-emergency">
            <SectionHeading title="Emergency Facilities" />

            <div className="space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-3 text-[15px] font-semibold text-neutral-900 pt-2">
                  Hospitals :
                </div>
                <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {activeStationInfo.emergency?.hospitals?.length > 0 ? (
                    activeStationInfo.emergency.hospitals.map((h, i) => (
                      <a
                        key={i}
                        href={getMapsSearchUrl(`${h.name} ${h.location || ''}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start gap-3.5"
                      >
                        <CmrlHospitalTileIcon />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-neutral-900 group-hover:text-[#0014E6] leading-snug inline-flex items-center gap-1">
                            <span>{h.name}</span>
                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                          </div>
                          <div className="text-sm text-neutral-600 mt-0.5">
                            {h.location ? `${h.location} At ${h.distance}` : h.distance}
                          </div>
                        </div>
                      </a>
                    ))
                  ) : (
                    <span className="text-sm text-neutral-500">Not listed</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-3 text-[15px] font-semibold text-neutral-900 pt-2">
                  Police Station :
                </div>
                <div className="md:col-span-9">
                  {activeStationInfo.emergency?.policeStation ? (
                    <a
                      href={getMapsSearchUrl(
                        `${activeStationInfo.emergency.policeStation.name} ${activeStationInfo.emergency.policeStation.location || ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-3.5"
                    >
                      <CmrlPoliceTileIcon />
                      <div>
                        <div className="text-sm font-semibold text-neutral-900 group-hover:text-[#0014E6] leading-snug inline-flex items-center gap-1">
                          <span>{activeStationInfo.emergency.policeStation.name}</span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                        </div>
                        <div className="text-sm text-neutral-600 mt-0.5">
                          {activeStationInfo.emergency.policeStation.location
                            ? `${activeStationInfo.emergency.policeStation.location} At ${activeStationInfo.emergency.policeStation.distance}`
                            : activeStationInfo.emergency.policeStation.distance}
                        </div>
                      </div>
                    </a>
                  ) : (
                    <span className="text-sm text-neutral-500">Not listed</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-3 text-[15px] font-semibold text-neutral-900 pt-2">
                  Fire Station :
                </div>
                <div className="md:col-span-9">
                  {activeStationInfo.emergency?.fireStation ? (
                    <a
                      href={getMapsSearchUrl(
                        `${activeStationInfo.emergency.fireStation.name} ${activeStationInfo.emergency.fireStation.location || ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-3.5"
                    >
                      <CmrlFireTileIcon />
                      <div>
                        <div className="text-sm font-semibold text-neutral-900 group-hover:text-[#0014E6] leading-snug inline-flex items-center gap-1">
                          <span>{activeStationInfo.emergency.fireStation.name}</span>
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                        </div>
                        <div className="text-sm text-neutral-600 mt-0.5">
                          {activeStationInfo.emergency.fireStation.location
                            ? `${activeStationInfo.emergency.fireStation.location} At ${activeStationInfo.emergency.fireStation.distance}`
                            : activeStationInfo.emergency.fireStation.distance}
                        </div>
                      </div>
                    </a>
                  ) : (
                    <span className="text-sm text-neutral-500">Not listed</span>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ===================================================================
            EXPANDED RIGHT STICKY SIDEBAR (320px / 360px): CORRIDOR STATION LIST
           =================================================================== */}
        <aside className="hidden lg:flex flex-col bg-white border border-neutral-200 rounded-[4px] overflow-hidden sticky top-28 max-h-[calc(100vh-8rem)]">
          <div
            className="h-1.5 w-full flex-shrink-0"
            style={{ backgroundColor: activeLineMeta.color }}
          />
          <div className="px-4 py-4 border-b border-neutral-200 bg-[#F8FAFD] flex-shrink-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: activeLineMeta.color }}
                />
                <h3 className="text-[15px] font-semibold text-neutral-950 truncate">
                  {activeLineMeta.label}
                </h3>
              </div>
              <span className="text-xs font-semibold text-neutral-600 bg-white border border-neutral-200 px-2 py-0.5 rounded tabular-nums flex-shrink-0">
                {filteredStations.length}
              </span>
            </div>

            {/* Sidebar Station Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder={`Search ${activeLineMeta.short.toLowerCase()} stations...`}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 text-sm border border-neutral-300 rounded-[4px] bg-white focus:outline-hidden focus:border-[#0014E6]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Scrollable Corridor Station Rail */}
          <div className={`flex-1 overflow-y-auto divide-y divide-neutral-100 ${THIN_SCROLLBAR}`}>
            {filteredStations.length > 0 ? (
              filteredStations.map((st, idx) => {
                const isActive = selectedStationKey === st.key;
                const entryCount = getQuickEntryCount(st.name);

                return (
                  <button
                    key={`${st.line}-${st.key}`}
                    onClick={() => handleSelectStation(st.key)}
                    className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors group ${
                      isActive ? 'bg-[#EEF3FC]' : 'hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {isSingleLineRail ? (
                        <div className="relative self-stretch flex flex-col items-center justify-center w-4 flex-shrink-0 my-[-12px] py-3">
                          {idx > 0 && (
                            <span
                              className="absolute top-0 bottom-1/2 w-[3px]"
                              style={{ backgroundColor: st.lineColor }}
                            />
                          )}
                          {idx < filteredStations.length - 1 && (
                            <span
                              className="absolute top-1/2 bottom-0 w-[3px]"
                              style={{ backgroundColor: st.lineColor }}
                            />
                          )}
                          <span
                            className={`relative z-10 rounded-full border-2 transition-transform ${
                              isActive
                                ? 'w-3.5 h-3.5 scale-110'
                                : st.isInterchange
                                ? 'w-3 h-3 bg-white ring-1 ring-neutral-900'
                                : 'w-2.5 h-2.5 bg-white'
                            }`}
                            style={{
                              borderColor: st.lineColor,
                              backgroundColor: isActive ? st.lineColor : '#FFFFFF'
                            }}
                          />
                        </div>
                      ) : (
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: st.lineColor }}
                        />
                      )}

                      <div className="min-w-0 flex-1">
                        <div
                          className={`text-sm truncate leading-snug ${
                            isActive
                              ? 'font-semibold text-[#0014E6]'
                              : 'font-medium text-neutral-800 group-hover:text-neutral-950'
                          }`}
                        >
                          {st.name}
                        </div>
                        <div className="text-xs text-neutral-500 flex items-center gap-1.5 mt-0.5 capitalize">
                          <span>{st.type}</span>
                          {st.isInterchange && (
                            <>
                              <span>·</span>
                              <span className="font-medium text-neutral-700">Interchange</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {entryCount !== null && entryCount > 0 && (
                      <span
                        className={`text-xs tabular-nums flex-shrink-0 ${
                          isActive ? 'font-semibold text-[#0014E6]' : 'text-neutral-500'
                        }`}
                      >
                        {entryCount.toLocaleString('en-IN')}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-6 text-center text-sm text-neutral-500">
                No matching stations found.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}