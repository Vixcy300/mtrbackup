import React, { useState, useMemo, useEffect } from 'react';
import {
  TrainFront,
  MapPin,
  Sparkles,
  Info,
  ArrowRight,
  ArrowLeftRight,
  Clock
} from 'lucide-react';
import {
  CORRIDOR_TIMINGS,
  getISTScheduleDayType,
  formatMinutes12h
} from '../data/chennaiMetroGeo';
import {
  getEstimatedActiveTrains,
  getStationRailWindow,
  getCorridorStationSequence,
  TRACKING_META
} from '../services/trainTrackingEngine';

function format24hTo12h(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return hhmm || '';
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  return formatMinutes12h(h * 60 + m);
}

function formatCompactRailTag(etaSec) {
  if (etaSec <= 0) return 'Now';
  if (etaSec <= 40) return 'Arriving';
  const mins = Math.floor(etaSec / 60);
  const secs = Math.floor(etaSec % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function formatShortStationLabel(name = '') {
  if (name.includes('Jayalalithaa CMBT')) return 'CMBT';
  if (name.includes('Arignar Anna Alandur')) return 'Alandur';
  if (name.includes('Puratchi Thalaivar')) return 'Chennai Central';
  if (name.includes('Chennai International Airport')) return 'Airport';
  if (name.includes('OTA - Nanganallur')) return 'OTA Nanganallur';
  return name;
}

/**
 * Sleek side-profile Chennai Metro coach icon with sloped aerodynamic nose,
 * tinted windows, bogies resting on the track, and subtle headlight beam.
 */
function MetroTrainCoach({ isDwelling, isApproaching, color }) {
  const bodyFill = isDwelling ? '#059669' : color || '#2563eb';
  return (
    <svg
      viewBox="0 0 50 20"
      width="46"
      height="19"
      className={`overflow-visible drop-shadow-[0_2px_4px_rgba(15,23,42,0.22)] ${
        isApproaching ? 'animate-pulse' : ''
      }`}
      aria-hidden="true"
    >
      {/* Subtle forward headlight beam when running */}
      {!isDwelling && (
        <polygon points="41,9 51,5.5 51,14.5 41,12" fill="#fde047" fillOpacity="0.45" />
      )}
      {/* Roof AC fairing */}
      <rect x="7" y="1" width="22" height="2.2" rx="1.1" fill="#94a3b8" />
      {/* Coach body + aerodynamic nose */}
      <path
        d="M3 4.5C3 3.4 3.9 2.5 5 2.5H33.5C36.8 2.5 39.2 4.3 41 7.6L42.2 10.2C42.7 11.4 42.1 14 40.2 14H5C3.9 14 3 13.1 3 12V4.5Z"
        fill={bodyFill}
      />
      {/* Metallic lower stripe */}
      <path d="M3 11.8H41.8C41.5 13.1 40.8 14 39.8 14H5C3.9 14 3 13.1 3 12Z" fill="#0f172a" fillOpacity="0.22" />
      {/* Passenger windows */}
      <rect x="6" y="4.8" width="5.5" height="4.4" rx="1" fill="#ffffff" fillOpacity="0.92" />
      <rect x="13.5" y="4.8" width="5.5" height="4.4" rx="1" fill="#ffffff" fillOpacity="0.92" />
      <rect x="21" y="4.8" width="5.5" height="4.4" rx="1" fill="#ffffff" fillOpacity="0.92" />
      <rect x="28.5" y="4.8" width="4.5" height="4.4" rx="1" fill="#ffffff" fillOpacity="0.92" />
      {/* Tinted cab windshield */}
      <path d="M34.8 4.6H37.2C38.4 4.6 39.5 6 40.2 8.2L40.5 9.2H34.8V4.6Z" fill="#0f172a" fillOpacity="0.82" />
      {/* Headlight lamp */}
      <circle cx="41.4" cy="11.2" r="1.2" fill="#fef08a" />
      {/* Bogie wheels */}
      <circle cx="10.5" cy="15.8" r="2" fill="#1e293b" />
      <circle cx="10.5" cy="15.8" r="0.8" fill="#cbd5e1" />
      <circle cx="16.5" cy="15.8" r="2" fill="#1e293b" />
      <circle cx="16.5" cy="15.8" r="0.8" fill="#cbd5e1" />
      <circle cx="29.5" cy="15.8" r="2" fill="#1e293b" />
      <circle cx="29.5" cy="15.8" r="0.8" fill="#cbd5e1" />
      <circle cx="35.5" cy="15.8" r="2" fill="#1e293b" />
      <circle cx="35.5" cy="15.8" r="0.8" fill="#cbd5e1" />
    </svg>
  );
}

export default function LiveTrainsView({ onOpenMap }) {
  const [selectedCorridor, setSelectedCorridor] = useState('line1');
  const [manualDayType, setManualDayType] = useState(null); // null = automatic IST midnight rollover
  const [direction, setDirection] = useState('A'); // 'A' | 'B'
  const [selectedStationName, setSelectedStationName] = useState('Guindy');
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [showFullCorridor, setShowFullCorridor] = useState(false);

  // Smooth 1-second real-time update for gliding train animation & countdown (zero API calls)
  useEffect(() => {
    const timer = setInterval(() => {
      setNowTick(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentCorridorMeta = useMemo(
    () => CORRIDOR_TIMINGS.find(c => c.key === selectedCorridor) || CORRIDOR_TIMINGS[0],
    [selectedCorridor]
  );

  const stationSequence = useMemo(
    () => getCorridorStationSequence(selectedCorridor),
    [selectedCorridor]
  );

  useEffect(() => {
    if (!stationSequence.length) return;
    const exists = stationSequence.some(
      s => s.name.toLowerCase() === selectedStationName.toLowerCase()
    );
    if (!exists) {
      const midIdx = Math.floor(stationSequence.length / 2);
      setSelectedStationName(stationSequence[midIdx]?.name || stationSequence[0].name);
    }
  }, [stationSequence, selectedStationName]);

  const nowDate = useMemo(() => new Date(nowTick), [nowTick]);
  const effectiveDayType = manualDayType || getISTScheduleDayType(nowDate);

  const railData = useMemo(() => {
    return getStationRailWindow({
      corridorKey: selectedCorridor,
      stationName: selectedStationName,
      direction,
      dayTypeOverride: effectiveDayType,
      now: nowDate
    });
  }, [selectedCorridor, selectedStationName, direction, effectiveDayType, nowDate]);

  const corridorTracking = useMemo(() => {
    return getEstimatedActiveTrains({
      corridorKey: selectedCorridor,
      directionFilter: direction,
      dayTypeOverride: effectiveDayType,
      now: nowDate
    });
  }, [selectedCorridor, direction, effectiveDayType, nowDate]);

  const allOverview = useMemo(() => {
    return getEstimatedActiveTrains({
      corridorKey: 'all',
      directionFilter: 'all',
      dayTypeOverride: effectiveDayType,
      now: nowDate
    });
  }, [effectiveDayType, nowDate]);

  const istClockFormatted = useMemo(() => {
    return nowDate.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  }, [nowDate]);

  const nextTrain = railData.upcoming[0] || null;
  const secondTrain = railData.upcoming[1] || null;
  const thirdTrain = railData.upcoming[2] || null;
  const oppTrain = railData.oppositeNext || null;
  const isAtPlatform = nextTrain && nextTrain.etaSec <= 0;
  const isArriving = nextTrain && nextTrain.etaSec > 0 && nextTrain.etaSec <= 40;
  const isServiceOpen = railData.status.isOpen;

  const dirALabelShort = `To ${currentCorridorMeta.dirALabel.split('→').pop()?.trim()}`;
  const dirBLabelShort = `To ${currentCorridorMeta.dirBLabel.split('→').pop()?.trim()}`;

  const stopCount = railData.windowStations.length || 5;
  const selectedPct = stopCount > 1 ? (railData.selectedSlotIdx / (stopCount - 1)) * 100 : 50;
  const edgePadPct = 50 / stopCount;

  return (
    <div className="max-w-3xl mx-auto space-y-4 text-slate-900">
      {/* Compact Corridor Switcher Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {allOverview.corridorStatuses.map(c => {
          const isSelected = selectedCorridor === c.key;
          const activeCount = allOverview.trains.filter(t => t.corridorKey === c.key).length;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setSelectedCorridor(c.key)}
              title={c.isOpen ? `${c.shortName} · ${c.phase} · Every ${c.headwayMin}m` : `${c.shortName} · ${c.frequency}`}
              className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl border transition-all active:scale-98 ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white hover:bg-slate-50 text-slate-900 border-slate-200/90 shadow-2xs'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold truncate min-w-0">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${c.dotClass}`} />
                <span className="truncate">{c.shortName}</span>
              </span>
              <span className="inline-flex items-center gap-1 flex-shrink-0 tabular-nums">
                {c.isOpen && (
                  <span className={`text-[10px] font-medium ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                    {c.headwayMin}m
                  </span>
                )}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                    isSelected
                      ? c.isOpen || activeCount > 0
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-700 text-slate-300'
                      : c.isOpen || activeCount > 0
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {c.isOpen || activeCount > 0 ? activeCount : 'Off'}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          PRIMARY LIVE STATION CARD (Station · Hero Arrival · Rail · Quick Tiles)
         ===================================================================== */}
      <section className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)] space-y-4">
        {/* Top Control Row: Station Dropdown + Live Clock */}
        <div className="flex items-center justify-between gap-2.5">
          <label className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-xs font-semibold text-slate-500 flex-shrink-0">Station</span>
            <select
              value={selectedStationName}
              onChange={e => setSelectedStationName(e.target.value)}
              className="w-full min-w-0 font-bold text-sm text-slate-950 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-hidden focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 truncate cursor-pointer"
            >
              {stationSequence.map(st => (
                <option key={st.id} value={st.name}>
                  {st.name}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center gap-1.5 flex-shrink-0 bg-slate-50 border border-slate-200/80 rounded-xl px-2.5 py-1.5">
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isServiceOpen ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
            <span className="text-[11px] font-bold text-slate-700 tabular-nums whitespace-nowrap">{istClockFormatted}</span>
          </div>
        </div>

        {/* Segmented Direction Selector */}
        <div
          className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200/70"
          role="group"
          aria-label="Direction"
        >
          <button
            type="button"
            onClick={() => setDirection('A')}
            aria-pressed={direction === 'A'}
            className={`py-2 px-2.5 rounded-xl text-xs transition-all truncate ${
              direction === 'A'
                ? 'bg-white text-slate-950 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 font-medium'
            }`}
          >
            {dirALabelShort}
          </button>
          <button
            type="button"
            onClick={() => setDirection('B')}
            aria-pressed={direction === 'B'}
            className={`py-2 px-2.5 rounded-xl text-xs transition-all truncate ${
              direction === 'B'
                ? 'bg-white text-slate-950 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900 font-medium'
            }`}
          >
            {dirBLabelShort}
          </button>
        </div>

        {/* Clean Hero Arrival Block */}
        <div className="space-y-1.5 pt-0.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                {nextTrain && !isServiceOpen ? 'Last Train' : 'Next Train'}
              </span>
              {nextTrain && (
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums whitespace-nowrap flex-shrink-0 ${
                    isAtPlatform || isArriving
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-blue-50 text-blue-700 border border-blue-200/80'
                  }`}
                >
                  {nextTrain.etaExactClock}
                </span>
              )}
              {nextTrain?.isShortLoop && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 whitespace-nowrap">
                  Short-Loop
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="text-[11px] font-semibold text-slate-700 bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-xl whitespace-nowrap">
                {isServiceOpen
                  ? `Every ${railData.status.headwayMin}m · ${railData.status.phase}`
                  : railData.hasInTransitPostClose
                  ? 'Closing Transit'
                  : 'Closed'}
              </span>
              {railData.status.shortLoopActive && (
                <span className="hidden sm:inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full whitespace-nowrap">
                  3m Loop
                </span>
              )}
            </div>
          </div>

          {nextTrain ? (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`font-extrabold leading-none tracking-tight tabular-nums ${
                      isAtPlatform || isArriving
                        ? 'text-4xl sm:text-[42px] text-emerald-600'
                        : 'text-[42px] sm:text-5xl text-slate-950'
                    }`}
                  >
                    {isAtPlatform ? 'Now' : isArriving ? 'Arriving' : nextTrain.etaMinCeil}
                  </span>
                  {!isAtPlatform && !isArriving && (
                    <span className="text-base sm:text-lg font-semibold text-slate-500">min</span>
                  )}
                </div>
                <span className="text-xs sm:text-[13px] text-slate-500 tabular-nums whitespace-nowrap">
                  Arrives <strong className="text-slate-900">{nextTrain.arrivalTime12}</strong>
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-600 font-medium leading-snug">
                {nextTrain.locationText}
              </p>
            </>
          ) : (
            <>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-slate-500 leading-none">
                Opens {railData.nextOpeningTime12}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Service closed overnight · First arrival at {selectedStationName}
              </p>
            </>
          )}
        </div>

        {/* =================================================================
            MOBILE VERTICAL LIVE LINE TRACKER (< sm) — Zero Station Name Overlap
           ================================================================= */}
        <div className="sm:hidden rounded-2xl bg-slate-50/90 border border-slate-200/80 px-3 py-3 select-none">
          <div className="relative">
            {/* Vertical track line positioned strictly in left rail lane (x = 50px) */}
            <div className="absolute left-[50px] top-[21px] bottom-[21px] w-1.5 -translate-x-1/2 rounded-full bg-slate-200 overflow-hidden">
              {(isServiceOpen || railData.visibleTrains.length > 0) && (
                <div
                  className="w-full transition-all duration-500 opacity-35"
                  style={{
                    height: `${selectedPct}%`,
                    backgroundColor: currentCorridorMeta.hex
                  }}
                />
              )}
            </div>

            {/* Vertically Gliding Train(s) with Left Countdown Pill (Zero Overlap) */}
            <div className="absolute left-0 right-0 top-[21px] bottom-[21px] pointer-events-none">
              {railData.visibleTrains.map(tr => {
                const isHighlight = tr.isDwelling || tr.isApproaching;
                return (
                  <div
                    key={`m-${tr.id}`}
                    className="absolute left-0 -translate-y-1/2 z-20 flex items-center transition-[top] duration-1000 ease-linear"
                    style={{ top: `${tr.pct}%` }}
                  >
                    <span
                      className={`w-[38px] text-center text-[9.5px] font-bold py-0.5 rounded-md shadow-xs tabular-nums leading-tight ${
                        isHighlight
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {formatCompactRailTag(tr.etaSec)}
                    </span>
                    <div className="w-[24px] flex items-center justify-center -ml-0.5 rotate-90 origin-center">
                      <MetroTrainCoach
                        isDwelling={tr.isDwelling}
                        isApproaching={tr.isApproaching}
                        color={currentCorridorMeta.hex}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 5 Station Rows (Full Unclipped Names in Right Lane) */}
            <div>
              {railData.windowStations.map((st, idx) => (
                <button
                  key={`m-row-${st.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedStationName(st.name)}
                  className={`relative w-full h-[42px] flex items-center justify-between gap-2 pl-[68px] pr-2 rounded-xl text-left transition-colors focus:outline-hidden ${
                    st.isSelected ? 'bg-blue-50/75' : 'hover:bg-white/70'
                  }`}
                >
                  {/* Node Circle Centered on Track at x = 50px */}
                  <span
                    className={`absolute left-[50px] top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white z-10 ${
                      st.isSelected
                        ? 'w-3.5 h-3.5 border-[3.5px] shadow-[0_0_0_4px_rgba(37,99,235,0.18)]'
                        : 'w-2.5 h-2.5 border-2 border-slate-300'
                    }`}
                    style={st.isSelected ? { borderColor: currentCorridorMeta.hex } : undefined}
                  />

                  <span className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`text-xs truncate ${
                        st.isSelected ? 'font-bold text-slate-950' : 'font-medium text-slate-600'
                      }`}
                    >
                      {formatShortStationLabel(st.name)}
                    </span>
                    {st.isSelected && (
                      <span className="inline-block flex-shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-blue-600 text-white leading-none">
                        You
                      </span>
                    )}
                  </span>

                  {idx < railData.windowStations.length - 1 && railData.segmentLabels?.[idx] && (
                    <span className="text-[10px] font-medium text-slate-400 tabular-nums flex-shrink-0">
                      {railData.segmentLabels[idx]}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================================
            TABLET & DESKTOP HORIZONTAL TRACK STAGE (sm+)
           ================================================================= */}
        <div className="hidden sm:block rounded-2xl bg-slate-50/90 border border-slate-200/80 px-4 pt-5 pb-3.5 select-none">
          {/* Upper Track Stage: Moving Trains + Rail Bar + Station Dots */}
          <div className="relative h-[58px]">
            {/* Exact track bounds aligned dead-center over the N station grid columns below */}
            <div
              className="absolute bottom-[10px] h-0"
              style={{ left: `${edgePadPct}%`, right: `${edgePadPct}%` }}
            >
              {/* Base Track Rail */}
              <div className="absolute inset-x-0 -top-[3px] h-1.5 rounded-full bg-slate-200 overflow-hidden">
                {(isServiceOpen || railData.visibleTrains.length > 0) && (
                  <div
                    className="h-full transition-all duration-500 opacity-35"
                    style={{
                      width: `${selectedPct}%`,
                      backgroundColor: currentCorridorMeta.hex
                    }}
                  />
                )}
              </div>

              {/* Inter-Stop Travel Times */}
              {stopCount > 1 &&
                Array.from({ length: stopCount - 1 }).map((_, i) => {
                  const midPct = ((i + 0.5) / (stopCount - 1)) * 100;
                  return (
                    <span
                      key={i}
                      className="absolute top-[7px] -translate-x-1/2 text-[9px] font-semibold text-slate-400 tabular-nums pointer-events-none"
                      style={{ left: `${midPct}%` }}
                    >
                      {railData.segmentLabels?.[i] || ''}
                    </span>
                  );
                })}

              {/* Station Nodes */}
              {railData.windowStations.map((st, idx) => {
                const dotPct = stopCount > 1 ? (idx / (stopCount - 1)) * 100 : 50;
                return (
                  <button
                    key={`${st.id}-${idx}`}
                    type="button"
                    onClick={() => setSelectedStationName(st.name)}
                    style={{ left: `${dotPct}%` }}
                    aria-label={`Select ${st.name}`}
                    className="absolute top-0 -translate-x-1/2 -translate-y-1/2 p-1.5 z-10 group focus:outline-hidden"
                  >
                    <span
                      className={`block rounded-full bg-white transition-all group-hover:scale-125 ${
                        st.isSelected
                          ? 'w-4 h-4 border-[4px] shadow-[0_0_0_5px_rgba(37,99,235,0.18)]'
                          : 'w-3 h-3 border-[2.5px] border-slate-300'
                      }`}
                      style={st.isSelected ? { borderColor: currentCorridorMeta.hex } : undefined}
                    />
                  </button>
                );
              })}

              {/* Gliding Metro Train Coach(es) with Synchronized Floating ETA Pill */}
              {railData.visibleTrains.map(tr => {
                const isHighlight = tr.isDwelling || tr.isApproaching;
                return (
                  <div
                    key={tr.id}
                    className="absolute bottom-[3px] -translate-x-1/2 z-20 flex flex-col items-center transition-[left] duration-1000 ease-linear pointer-events-none"
                    style={{ left: `${tr.pct}%` }}
                  >
                    <div
                      className={`relative text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs whitespace-nowrap tabular-nums leading-tight mb-1.5 ${
                        isHighlight
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {formatCompactRailTag(tr.etaSec)}
                      <span
                        className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 ${
                          isHighlight ? 'bg-emerald-600' : 'bg-slate-900'
                        }`}
                      />
                    </div>
                    <MetroTrainCoach
                      isDwelling={tr.isDwelling}
                      isApproaching={tr.isApproaching}
                      color={currentCorridorMeta.hex}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lower Station Labels Grid (Zero Collision, Auto-Wrapping Aligned Directly Under Dots) */}
          <div
            className="grid gap-1 pt-2"
            style={{ gridTemplateColumns: `repeat(${stopCount}, minmax(0, 1fr))` }}
          >
            {railData.windowStations.map((st, idx) => (
              <button
                key={`lbl-${st.id}-${idx}`}
                type="button"
                onClick={() => setSelectedStationName(st.name)}
                title={st.name}
                className="flex flex-col items-center text-center px-0.5 focus:outline-hidden group"
              >
                <span
                  className={`text-[10px] sm:text-[11px] leading-tight line-clamp-2 ${
                    st.isSelected
                      ? 'text-slate-950 font-bold'
                      : 'text-slate-500 font-medium group-hover:text-slate-800'
                  }`}
                >
                  {formatShortStationLabel(st.name)}
                </span>
                {st.isSelected && (
                  <span className="mt-1 inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-blue-600 text-white whitespace-nowrap">
                    You
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* =================================================================
            COMPACT 2-COLUMN CARDS BELOW RAIL (Following Trains · Opposite Platform)
           ================================================================= */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Following Trains Card (2nd + 3rd train cleanly grouped, no duplicate list) */}
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Following Train
              </span>
              {secondTrain && (
                <span className="text-[10px] font-semibold text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded-full tabular-nums whitespace-nowrap flex-shrink-0">
                  {secondTrain.etaExactClock}
                </span>
              )}
            </div>

            {secondTrain ? (
              <>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="text-xl sm:text-2xl font-bold text-slate-900 leading-none tabular-nums whitespace-nowrap">
                    {secondTrain.etaMinCeil} <span className="text-xs font-semibold text-slate-500">min</span>
                  </span>
                  <span className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                    {secondTrain.arrivalTime12}
                  </span>
                </div>
                <div className="mt-1.5 text-[11px] text-slate-500 truncate tabular-nums">
                  {thirdTrain
                    ? `Then ${thirdTrain.arrivalTime12} (${thirdTrain.etaMinCeil}m)`
                    : railData.status.headwayMin
                    ? `Every ${railData.status.headwayMin} min`
                    : 'Final run window'}
                </div>
              </>
            ) : (
              <>
                <div className="mt-1.5 text-base font-bold text-slate-600 leading-tight">
                  {railData.status.isOpen || nextTrain ? 'Final train active' : 'Night Halt'}
                </div>
                <div className="mt-1 text-[11px] text-slate-400 truncate">
                  {railData.status.sched?.lastA
                    ? `Last ~${format24hTo12h(railData.status.sched.lastA)}`
                    : '5:00 AM – 11:00 PM'}
                </div>
              </>
            )}
          </div>

          {/* Opposite Platform Switch Card */}
          <button
            type="button"
            onClick={() => setDirection(prev => (prev === 'A' ? 'B' : 'A'))}
            className="text-left rounded-2xl border border-slate-200/90 bg-white hover:bg-slate-50 active:scale-99 p-3.5 transition-all group"
            title={`Switch direction to ${railData.oppositeDestName}`}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate">
                To {railData.oppositeDestName}
              </span>
              <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 flex-shrink-0 transition-colors" />
            </div>

            {oppTrain ? (
              <>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="text-xl sm:text-2xl font-bold text-slate-900 leading-none tabular-nums whitespace-nowrap">
                    {oppTrain.etaSec <= 0
                      ? 'Now'
                      : oppTrain.etaSec <= 40
                      ? 'Arriving'
                      : (
                        <>
                          {oppTrain.etaMinCeil}{' '}
                          <span className="text-xs font-semibold text-slate-500">min</span>
                        </>
                      )}
                  </span>
                  <span className="text-[11px] text-slate-500 tabular-nums whitespace-nowrap">
                    {oppTrain.arrivalTime12}
                  </span>
                </div>
                <div className="mt-1.5 text-[11px] text-blue-600 font-semibold truncate">
                  Tap to flip direction
                </div>
              </>
            ) : (
              <>
                <div className="mt-1.5 text-base font-bold text-slate-600 leading-tight">
                  {railData.oppositeOpeningTime12}
                </div>
                <div className="mt-1 text-[11px] text-slate-400 truncate">
                  First opposite arrival
                </div>
              </>
            )}
          </button>
        </div>

        {/* Clean Footer Action Row */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>
              <strong>{corridorTracking.trains.length}</strong> estimated trains active in this direction
            </span>
          </span>

          {onOpenMap && (
            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold flex-shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>GIS Map</span>
            </button>
          )}
        </div>
      </section>

      {/* =====================================================================
          SCHEDULE CONTROLS & EXPANDABLE ACTIVE TRAINS DRAWER
         ===================================================================== */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Service Day Schedule
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              First: {format24hTo12h(railData.status.sched?.firstA)} · {format24hTo12h(railData.status.sched?.firstB)} · Last: {format24hTo12h(railData.status.sched?.lastA)}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 text-xs font-semibold self-start sm:self-auto">
            {[
              { id: null, label: 'Auto' },
              { id: 'weekday', label: 'Mon–Fri' },
              { id: 'saturday', label: 'Saturday' },
              { id: 'sunday', label: 'Sun / Hol' }
            ].map(d => (
              <button
                key={String(d.id)}
                type="button"
                onClick={() => setManualDayType(d.id)}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  manualDayType === d.id
                    ? 'bg-emerald-600 text-white shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Toggle Full Active Trains & Corridor Stops */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>
              All stations along <strong>{currentCorridorMeta.shortName}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowFullCorridor(prev => !prev)}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-bold text-slate-800 transition-colors"
          >
            {showFullCorridor ? 'Hide Active Trains' : `View ${corridorTracking.trains.length} Trains`}
          </button>
        </div>

        {showFullCorridor && (
          <div className="pt-1 space-y-2 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
            {corridorTracking.trains.length > 0 ? (
              corridorTracking.trains.map(tr => (
                <div
                  key={tr.id}
                  onClick={() => setSelectedStationName(tr.nextStation)}
                  className="p-3 rounded-xl bg-slate-50 hover:bg-blue-50/60 border border-slate-200/80 cursor-pointer transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <TrainFront className="w-3.5 h-3.5" style={{ color: tr.color }} />
                      {tr.previousStation} <ArrowRight className="w-3 h-3 text-slate-400" /> {tr.nextStation}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-bold tabular-nums">
                      ~{tr.estimatedMinutesToNext} min
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${tr.segmentProgressPct}%`, backgroundColor: tr.color }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="py-6 text-center text-xs text-slate-400">
                No active trains currently operating on this corridor/direction.
              </div>
            )}
          </div>
        )}

        <div className="flex items-start gap-2 pt-2 border-t border-slate-100 text-[11.5px] text-slate-500 leading-relaxed">
          <Info className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
          <p className="m-0">
            {TRACKING_META.disclaimer} Intermediate departures are frequency-derived from CMRL boundary times & headways (short-loops Washermenpet ↔ Alandur, 3 min, run on Weekday Peak hours).
          </p>
        </div>
      </section>
    </div>
  );
}
