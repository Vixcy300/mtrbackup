import {
  METRO_LINES_GEO,
  CORRIDOR_TIMINGS,
  calculateDistanceKm,
  getISTDateTimeParts,
  getISTScheduleDayType,
  getCorridorDeparturesForDirection,
  getLiveCorridorStatus,
  formatMinutes12h
} from '../data/chennaiMetroGeo.js';

/**
 * Schedule-Based Live Train Tracking Engine
 * ---------------------------------------------------------------------------
 * IMPORTANT: CMRL does not expose a public real-time GPS/telemetry API for
 * individual train positions. All positions and arrival windows calculated
 * here are strictly SCHEDULE-BASED ESTIMATES derived from official CMRL
 * published boundary times, frequency periods, and corridor geometry—never
 * random coordinates or fabricated GPS data.
 */

export const TRACKING_META = {
  mode: 'schedule_estimated',
  isActualLiveGPS: false,
  isFrequencyDerived: true,
  badgeLabel: 'Schedule-Based Estimate',
  disclaimer:
    'Estimated train positions and arrivals derived from official CMRL schedules & headway intervals (frequency-derived, not live GPS).'
};

function normalizeStationName(name = '') {
  return String(name)
    .toLowerCase()
    .replace(/\bmetro\b/g, '')
    .replace(/\bstation\b/g, '')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * Project a point (lat, lng) orthogonally onto the nearest segment of a polyline,
 * returning its normalized fractional position along total route distance.
 */
function projectPointToPolylineFraction(lat, lng, pts, cumDist, totalKm, fallbackFrac) {
  if (!pts.length || pts.length < 2 || totalKm <= 0) return fallbackFrac;

  const cosLat = Math.cos((lat * Math.PI) / 180);
  let bestDistKm = Infinity;
  let bestCumKm = 0;

  for (let i = 0; i < pts.length - 1; i++) {
    const [aLat, aLng] = pts[i];
    const [bLat, bLng] = pts[i + 1];

    const abLat = bLat - aLat;
    const abLng = (bLng - aLng) * cosLat;
    const apLat = lat - aLat;
    const apLng = (lng - aLng) * cosLat;

    const abLenSq = abLat * abLat + abLng * abLng;
    const t = abLenSq > 1e-12 ? Math.max(0, Math.min(1, (apLat * abLat + apLng * abLng) / abLenSq)) : 0;

    const projLat = aLat + t * (bLat - aLat);
    const projLng = aLng + t * (bLng - aLng);
    const distKm = calculateDistanceKm(lat, lng, projLat, projLng);

    if (distKm < bestDistKm) {
      bestDistKm = distKm;
      const segLenKm = cumDist[i + 1] - cumDist[i];
      bestCumKm = cumDist[i] + t * segLenKm;
    }
  }

  return Math.max(0, Math.min(1, bestCumKm / totalKm));
}

/**
 * Build ordered polyline + segment-projected station fractions along a route
 */
function buildCorridorGeometry(trackCoords, stations) {
  const pts = Array.isArray(trackCoords) && trackCoords.length >= 2
    ? trackCoords
    : (stations || []).map(s => [s.lat, s.lng]);

  const cumDist = [0];
  let totalKm = 0;
  for (let i = 1; i < pts.length; i++) {
    totalKm += calculateDistanceKm(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
    cumDist.push(totalKm);
  }

  const pointFracs = cumDist.map(d => (totalKm > 0 ? d / totalKm : 0));

  const stationNodes = (stations || []).map((st, idx) => {
    const fallbackFrac = stations.length > 1 ? idx / (stations.length - 1) : 0;
    const frac = projectPointToPolylineFraction(st.lat, st.lng, pts, cumDist, totalKm, fallbackFrac);
    return {
      id: st.id,
      name: st.name,
      normName: normalizeStationName(st.name),
      lat: st.lat,
      lng: st.lng,
      isInterchange: Array.isArray(st.interchange) && st.interchange.length > 1,
      frac
    };
  });

  // Preserve monotonic station ordering along corridor
  for (let i = 1; i < stationNodes.length; i++) {
    if (stationNodes[i].frac < stationNodes[i - 1].frac) {
      stationNodes[i].frac = stationNodes[i - 1].frac;
    }
  }

  return { pts, pointFracs, totalKm, stations: stationNodes };
}

/**
 * Build Inter-Corridor (Central -> CMBT -> Alandur -> Airport) geometry
 * reusing the real curved Green Line (Central -> Alandur) + Blue Line (Alandur -> Airport) routeTracks
 */
function buildInterCorridorGeometry() {
  const green = METRO_LINES_GEO.line2 || {};
  const blue = METRO_LINES_GEO.line1 || {};
  const greenStations = green.stations || [];
  const blueStations = blue.stations || [];

  const gIdx = greenStations.findIndex(s => s.id === 'SAL2');
  const bIdx = blueStations.findIndex(s => s.id === 'SAL1');
  const gAlandur = gIdx >= 0 ? greenStations[gIdx] : null;
  const bAlandur = bIdx >= 0 ? blueStations[bIdx] : null;

  const findTrackIndexForStation = (trackPts, st) => {
    if (!Array.isArray(trackPts) || !trackPts.length || !st) return -1;
    const exactIdx = trackPts.findIndex(p => p[0] === st.lat && p[1] === st.lng);
    if (exactIdx >= 0) return exactIdx;
    let bestIdx = 0;
    let bestDist = Infinity;
    trackPts.forEach((p, idx) => {
      const d = calculateDistanceKm(st.lat, st.lng, p[0], p[1]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  const gTrack = Array.isArray(green.routeTrack) ? green.routeTrack : [];
  const bTrack = Array.isArray(blue.routeTrack) ? blue.routeTrack : [];
  const gTrackEnd = findTrackIndexForStation(gTrack, gAlandur);
  const bTrackAt = findTrackIndexForStation(bTrack, bAlandur);

  const greenLeg = gIdx >= 0 ? greenStations.slice(0, gIdx + 1) : greenStations;
  const blueLeg = bIdx >= 0 ? blueStations.slice(bIdx + 1) : [];
  const combinedStations = [...greenLeg, ...blueLeg];

  const track =
    gTrackEnd >= 0 && bTrackAt >= 0
      ? [...gTrack.slice(0, gTrackEnd + 1), ...bTrack.slice(bTrackAt + 1)]
      : combinedStations.map(s => [s.lat, s.lng]);

  return buildCorridorGeometry(track, combinedStations);
}

/**
 * Build Yellow Line (Corridor 4: Poonamallee Bypass -> Porur Junction -> Vadapalani)
 * Reuses the full 14.6 km routeTrack; includes Vadapalani east terminal beyond Porur
 * (where 6 intermediate unfinished stations are currently skipped under a 40 km/h cap).
 */
function buildYellowLineGeometry() {
  const line4Geo = METRO_LINES_GEO.line4 || {};
  const greenStations = METRO_LINES_GEO.line2?.stations || [];
  const vadapalaniGreen = greenStations.find(s => normalizeStationName(s.name) === 'vadapalani');
  const openWestStations = (line4Geo.stations || []).slice().reverse();

  const stations = [...openWestStations];
  if (!stations.some(s => normalizeStationName(s.name) === 'vadapalani')) {
    stations.push({
      id: 'SVP',
      name: 'Vadapalani',
      lat: vadapalaniGreen?.lat || 13.0505,
      lng: vadapalaniGreen?.lng || 80.2121,
      interchange: ['02', '04']
    });
  }

  return buildCorridorGeometry(line4Geo.routeTrack, stations);
}

// Precompute corridor geometries once (static data caching)
const CORRIDOR_GEOMETRIES = {
  line1: buildCorridorGeometry(METRO_LINES_GEO.line1?.routeTrack, METRO_LINES_GEO.line1?.stations),
  line2: buildCorridorGeometry(METRO_LINES_GEO.line2?.routeTrack, METRO_LINES_GEO.line2?.stations),
  intercorridor: buildInterCorridorGeometry(),
  line4: buildYellowLineGeometry()
};

const TRAPEZOID_ALPHA = 0.22;

function computeTrapezoidalMotion(u, segMeters, segSec, alpha = TRAPEZOID_ALPHA, maxAllowedKmh = 80) {
  const t = Math.max(0, Math.min(1, u));
  const a = Math.max(0.05, Math.min(0.45, alpha));
  const normArea = 1 - a; // integral of unit trapezoidal speed from 0..1
  let distFrac = 0;
  let speedFrac = 0;

  if (t < a) {
    distFrac = (t * t) / (2 * a * normArea);
    speedFrac = t / a;
  } else if (t <= 1 - a) {
    distFrac = (a / 2 + (t - a)) / normArea;
    speedFrac = 1;
  } else {
    const rem = 1 - t;
    distFrac = 1 - (rem * rem) / (2 * a * normArea);
    speedFrac = rem / a;
  }

  const vPeakKmh = Math.min(
    maxAllowedKmh,
    ((segMeters / Math.max(1, segSec)) / Math.max(0.1, normArea)) * 3.6
  );

  return {
    distFrac: Math.max(0, Math.min(1, distFrac)),
    speedKmh: Math.round(speedFrac * vPeakKmh)
  };
}

/**
 * Determine realistic physical running parameters for a station-to-station link:
 * - Blue / Green / Inter-Corridor & Yellow West (Poonamallee-Porur): 80 km/h ceiling (0.85 m/s^2 accel/braking)
 * - Yellow East (Porur Junction <-> Vadapalani): 40 km/h capped construction/manual zone (no stops)
 */
function computeHopPhysics(corridorKey, curSt, nxtSt, segKm) {
  const isYellowEastRestricted =
    corridorKey === 'line4' &&
    ((curSt.id === 'PRJ' && nxtSt.id === 'SVP') || (curSt.id === 'SVP' && nxtSt.id === 'PRJ'));

  const ceilingKmh = isYellowEastRestricted ? 40 : 80;
  // Comfort metro acceleration/braking ~0.85 m/s^2 limits peak speed on short ~0.9 km city hops
  const accelMps2 = 0.85;
  const maxReachableMps = Math.min(
    ceilingKmh / 3.6,
    Math.sqrt(accelMps2 * Math.max(0.35, segKm) * 1000 * 0.92)
  );
  const peakKmh = Math.max(isYellowEastRestricted ? 36 : 42, Math.round(maxReachableMps * 3.6));
  const peakMps = peakKmh / 3.6;

  // Time = accel/decel time + cruising time
  const tRamp = 2 * (peakMps / accelMps2);
  const dRamp = (peakMps * peakMps) / accelMps2;
  const dCruise = Math.max(0, segKm * 1000 - dRamp);
  const rawSec = Math.max(10, tRamp + dCruise / peakMps);
  const alpha = Math.max(0.08, Math.min(0.45, (tRamp / 2) / rawSec));

  return {
    rawSec,
    alpha,
    peakKmh,
    maxAllowedKmh: ceilingKmh,
    isSpeedRestricted: isYellowEastRestricted
  };
}

// Shared physical running times per station-to-station link so shared corridors (Green & Inter-Corridor)
// have identical Central <-> Alandur running times
const PHYSICAL_LINK_RUN_SEC = new Map();
function getPhysicalLinkKey(stA, stB) {
  const a = normalizeStationName(stA?.name);
  const b = normalizeStationName(stB?.name);
  return a < b ? `${a}--${b}` : `${b}--${a}`;
}

/**
 * Build cumulative arrival/departure travel-time offsets (including ~40s station door/passenger dwell
 * and corridor speed physics calibrated to official end-to-end journey duration).
 */
function buildDirectionalTimeTable(corridorKey, geom, totalJourneySec, reverse = false) {
  const ordered = reverse ? [...geom.stations].reverse() : [...geom.stations];
  const n = ordered.length;
  if (n === 0) return { entries: [], hops: [], byId: {}, byNorm: {}, totalJourneySec };
  if (n === 1) {
    const single = {
      ...ordered[0],
      dirFrac: reverse ? 1 - ordered[0].frac : ordered[0].frac,
      arrivalSec: 0,
      dwellSec: 0,
      departureSec: 0
    };
    return {
      entries: [single],
      hops: [],
      byId: { [single.id]: single },
      byNorm: { [single.normName]: single },
      totalJourneySec
    };
  }

  // Standard 40s station dwell (doors open, passenger boarding/alighting, doors close); 45s at interchanges
  const rawDwells = ordered.map((st, idx) => {
    if (idx === 0 || idx === n - 1) return 0;
    return st.isInterchange ? 45 : 40;
  });
  const totalRawDwell = rawDwells.reduce((a, b) => a + b, 0);
  const maxDwellBudget = Math.floor(totalJourneySec * 0.58);
  const dwellScale = totalRawDwell > maxDwellBudget && totalRawDwell > 0 ? maxDwellBudget / totalRawDwell : 1;
  const dwells = rawDwells.map(d => Math.round(d * dwellScale));
  const totalDwellSec = dwells.reduce((a, b) => a + b, 0);

  const runningBudgetSec = Math.max(60, totalJourneySec - totalDwellSec);
  const totalKm = Math.max(1, geom.totalKm || 15);
  const dirFracs = ordered.map(st => (reverse ? 1 - st.frac : st.frac));

  const hops = [];
  for (let i = 0; i < n - 1; i++) {
    const segKm = Math.max(0.3, Math.abs(dirFracs[i + 1] - dirFracs[i]) * totalKm);
    const phys = computeHopPhysics(corridorKey, ordered[i], ordered[i + 1], segKm);
    hops.push({ ...phys, segKm, linkKey: getPhysicalLinkKey(ordered[i], ordered[i + 1]) });
  }
  const sumRawRun = hops.reduce((acc, h) => acc + h.rawSec, 0) || 1;

  const entries = [];
  const byId = {};
  const byNorm = {};
  let cursorSec = 0;

  for (let i = 0; i < n; i++) {
    const arrivalSec = i === n - 1 && corridorKey !== 'intercorridor' ? totalJourneySec : Math.round(cursorSec);
    const dwellSec = dwells[i];
    const departureSec = i === n - 1 ? arrivalSec : arrivalSec + dwellSec;

    const item = {
      ...ordered[i],
      index: i,
      dirFrac: dirFracs[i],
      arrivalSec,
      dwellSec,
      departureSec
    };
    entries.push(item);
    byId[item.id] = item;
    byNorm[item.normName] = item;

    if (i < n - 1) {
      let segRunSec;
      if (corridorKey === 'intercorridor' && PHYSICAL_LINK_RUN_SEC.has(hops[i].linkKey)) {
        segRunSec = PHYSICAL_LINK_RUN_SEC.get(hops[i].linkKey);
      } else {
        segRunSec = (hops[i].rawSec / sumRawRun) * runningBudgetSec;
        if (!PHYSICAL_LINK_RUN_SEC.has(hops[i].linkKey)) {
          PHYSICAL_LINK_RUN_SEC.set(hops[i].linkKey, segRunSec);
        }
      }
      cursorSec = departureSec + segRunSec;
    }
  }

  const effectiveJourneySec = entries[entries.length - 1]?.arrivalSec || totalJourneySec;
  return { entries, hops, byId, byNorm, totalJourneySec: effectiveJourneySec };
}

// Cache precomputed directional timetables per corridor
const TIMETABLE_CACHE = {};
function getDirectionalTimeTable(corridor, reverse = false) {
  const key = `${corridor.key}-${reverse ? 'B' : 'A'}`;
  if (!TIMETABLE_CACHE[key]) {
    // Ensure primary Blue & Green physical link times are populated before Inter-Corridor reuses them
    if (corridor.key === 'intercorridor') {
      const blue = CORRIDOR_TIMINGS.find(c => c.key === 'line1');
      const green = CORRIDOR_TIMINGS.find(c => c.key === 'line2');
      if (blue) getDirectionalTimeTable(blue, reverse);
      if (green) getDirectionalTimeTable(green, reverse);
    }
    const geom = CORRIDOR_GEOMETRIES[corridor.key] || CORRIDOR_GEOMETRIES.line1;
    const totalJourneySec = (corridor.estimatedEndToEndMins || 40) * 60;
    TIMETABLE_CACHE[key] = buildDirectionalTimeTable(corridor.key, geom, totalJourneySec, reverse);
  }
  return TIMETABLE_CACHE[key];
}

/**
 * Given elapsed time (seconds) along a directional timetable, resolve:
 * - exact corridor fraction (dwelling ~40s at platforms; smooth accel/cruise/brake between stops)
 * - previous & next stations, segment progress %, live estimated speedKmh, and ETA seconds
 */
function resolveTrainStateAtElapsed(timeTable, elapsedSec, reverse = false) {
  const { entries, hops } = timeTable;
  if (!entries.length) {
    return { corridorFrac: 0, prevStation: null, nextStation: null, nextEtaSec: 0, segmentProgressPct: 0, isDwelling: false, speedKmh: 0, isSpeedRestricted: false };
  }
  if (entries.length === 1 || elapsedSec <= 0) {
    return {
      corridorFrac: reverse ? 1 - entries[0].dirFrac : entries[0].dirFrac,
      prevStation: entries[0],
      nextStation: entries[1] || entries[0],
      nextEtaSec: entries[1] ? entries[1].arrivalSec : 0,
      segmentProgressPct: 0,
      isDwelling: true,
      speedKmh: 0,
      isSpeedRestricted: false
    };
  }

  const last = entries[entries.length - 1];
  if (elapsedSec >= last.arrivalSec) {
    return {
      corridorFrac: reverse ? 1 - last.dirFrac : last.dirFrac,
      prevStation: entries[entries.length - 2] || last,
      nextStation: last,
      nextEtaSec: 0,
      segmentProgressPct: 100,
      isDwelling: true,
      speedKmh: 0,
      isSpeedRestricted: false
    };
  }

  for (let i = 0; i < entries.length - 1; i++) {
    const cur = entries[i];
    const nxt = entries[i + 1];
    const hop = hops?.[i] || { peakKmh: 70, isSpeedRestricted: false };

    // Dwelling at station platform (~40s doors/passengers)
    if (elapsedSec >= cur.arrivalSec && elapsedSec <= cur.departureSec && cur.dwellSec > 0) {
      return {
        corridorFrac: reverse ? 1 - cur.dirFrac : cur.dirFrac,
        prevStation: cur,
        nextStation: nxt,
        nextEtaSec: Math.max(0, nxt.arrivalSec - elapsedSec),
        segmentProgressPct: 0,
        isDwelling: true,
        speedKmh: 0,
        isSpeedRestricted: false
      };
    }

    // Moving between cur and nxt (trapezoidal accel -> cruise -> decel, speed derived from actual hop motion)
    if (elapsedSec >= cur.departureSec && elapsedSec <= nxt.arrivalSec) {
      const segDur = Math.max(1, nxt.arrivalSec - cur.departureSec);
      const u = Math.max(0, Math.min(1, (elapsedSec - cur.departureSec) / segDur));
      const { distFrac, speedKmh } = computeTrapezoidalMotion(
        u,
        (hop.segKm || 1) * 1000,
        segDur,
        hop.alpha,
        hop.maxAllowedKmh || 80
      );
      const dirFrac = cur.dirFrac + distFrac * (nxt.dirFrac - cur.dirFrac);
      return {
        corridorFrac: reverse ? 1 - dirFrac : dirFrac,
        prevStation: cur,
        nextStation: nxt,
        nextEtaSec: Math.max(0, nxt.arrivalSec - elapsedSec),
        segmentProgressPct: Math.round(distFrac * 100),
        isDwelling: false,
        speedKmh,
        isSpeedRestricted: Boolean(hop.isSpeedRestricted)
      };
    }
  }

  return {
    corridorFrac: reverse ? 1 - last.dirFrac : last.dirFrac,
    prevStation: entries[entries.length - 2] || last,
    nextStation: last,
    nextEtaSec: 0,
    segmentProgressPct: 100,
    isDwelling: true,
    speedKmh: 0,
    isSpeedRestricted: false
  };
}

function interpolateAlongTrack(geom, corridorFrac, reverse = false) {
  const clamped = Math.max(0, Math.min(1, corridorFrac));
  const { pts, pointFracs } = geom;
  if (!pts.length) return { lat: 13.05, lng: 80.22, bearingDeg: 0 };
  if (pts.length === 1) return { lat: pts[0][0], lng: pts[0][1], bearingDeg: 0 };

  let segIdx = 0;
  for (let i = 0; i < pointFracs.length - 1; i++) {
    if (clamped >= pointFracs[i] && clamped <= pointFracs[i + 1]) {
      segIdx = i;
      break;
    }
  }

  const p1 = pts[segIdx];
  const p2 = pts[Math.min(pts.length - 1, segIdx + 1)];
  const span = Math.max(1e-6, pointFracs[segIdx + 1] - pointFracs[segIdx]);
  const localT = Math.max(0, Math.min(1, (clamped - pointFracs[segIdx]) / span));

  const lat = p1[0] + (p2[0] - p1[0]) * localT;
  const lng = p1[1] + (p2[1] - p1[1]) * localT;

  const from = reverse ? p2 : p1;
  const to = reverse ? p1 : p2;
  const midLat = ((from[0] + to[0]) / 2) * (Math.PI / 180);
  const bearingRad = Math.atan2((to[1] - from[1]) * Math.cos(midLat), to[0] - from[0]);
  const bearingDeg = ((bearingRad * 180) / Math.PI + 360) % 360;

  return { lat, lng, bearingDeg };
}

/**
 * Shared generator for Blue Line Weekday Peak short-loop departures (Washermenpet <-> Alandur)
 * Anchor time accounts for main-line travel time from origin terminal to short-loop start station + 3 min offset.
 */
function buildBlueLineShortLoopDepartures(corridor, dayType, baseDepsA, baseDepsB, shortLoopCfg) {
  if (corridor.key !== 'line1' || dayType !== 'weekday' || !shortLoopCfg?.available) {
    return { A: [], B: [] };
  }

  const tableA = getDirectionalTimeTable(corridor, false);
  const tableB = getDirectionalTimeTable(corridor, true);

  const buildForDir = (deps, table, originId, endId) => {
    const originEntry = table.byId[originId];
    const endEntry = table.byId[endId];
    if (!originEntry || !endEntry) return [];

    const travelFromTerminalSec = originEntry.departureSec;
    const loopDurationSec = Math.max(60, endEntry.arrivalSec - originEntry.departureSec);
    const list = [];

    deps.forEach(dep => {
      // Loop origin starts at Washermenpet (Dir A) or Alandur (Dir B) 3 min after main-line passes it
      const loopStartSec = dep.departureMin * 60 + travelFromTerminalSec + 180;
      const loopStartMin = loopStartSec / 60;
      const inPeakDep =
        (loopStartMin >= shortLoopCfg.startMin && loopStartMin < shortLoopCfg.endMin) ||
        (loopStartMin >= shortLoopCfg.eveningStartMin && loopStartMin < shortLoopCfg.eveningEndMin);
      if (!inPeakDep) return;

      list.push({
        id: `BL-SL-${originId === 'SWA' ? 'A' : 'B'}-${Math.round(loopStartSec)}`,
        loopStartSec,
        loopDurationSec,
        originArrivalBaseSec: originEntry.arrivalSec,
        originDepartureBaseSec: originEntry.departureSec
      });
    });

    return list;
  };

  return {
    A: buildForDir(baseDepsA, tableA, 'SWA', 'SAL1'),
    B: buildForDir(baseDepsB, tableB, 'SAL1', 'SWA')
  };
}

function getExactISTSeconds(now) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).formatToParts(now);
  const rawH = Number(parts.find(p => p.type === 'hour')?.value || 0);
  const h = rawH === 24 ? 0 : rawH;
  const m = Number(parts.find(p => p.type === 'minute')?.value || 0);
  const s = Number(parts.find(p => p.type === 'second')?.value || 0);
  return h * 3600 + m * 60 + s;
}

/**
 * Main Schedule-Based Estimated Train Tracking Engine
 * Note: Tracks all dispatched trains until they complete their journey, even after departure hours close.
 */
export function getEstimatedActiveTrains({
  corridorKey = 'all',
  directionFilter = 'all',
  dayTypeOverride = null,
  now = new Date()
} = {}) {
  const ist = getISTDateTimeParts(now);
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const nowMins = ist.totalMinutes;
  const nowSec = getExactISTSeconds(now);

  const targetCorridors =
    corridorKey === 'all'
      ? CORRIDOR_TIMINGS
      : CORRIDOR_TIMINGS.filter(c => c.key === corridorKey || c.id === corridorKey);

  const trains = [];
  const corridorStatuses = [];

  targetCorridors.forEach(corridor => {
    const status = getLiveCorridorStatus(corridor, dayType, now);
    const geom = CORRIDOR_GEOMETRIES[corridor.key];
    corridorStatuses.push({
      key: corridor.key,
      id: corridor.id,
      name: corridor.name,
      shortName: corridor.shortName,
      route: corridor.route,
      dotClass: corridor.dotClass,
      hex: corridor.hex,
      ...status
    });

    if (!geom || geom.pts.length < 2) return;

    const depsA = getCorridorDeparturesForDirection(corridor, 'A', dayType);
    const depsB = getCorridorDeparturesForDirection(corridor, 'B', dayType);
    const tableA = getDirectionalTimeTable(corridor, false);
    const tableB = getDirectionalTimeTable(corridor, true);

    const processDirection = (deps, table, direction) => {
      if (directionFilter !== 'all' && directionFilter !== direction) return;
      const reverse = direction === 'B';
      const dirLabel = reverse ? corridor.dirBLabel : corridor.dirALabel;
      const totalSec = table.totalJourneySec;

      deps.forEach(dep => {
        const elapsedSec = nowSec - dep.departureMin * 60;
        if (elapsedSec < 0 || elapsedSec > totalSec) return;

        const state = resolveTrainStateAtElapsed(table, elapsedSec, reverse);
        const pos = interpolateAlongTrack(geom, state.corridorFrac, reverse);
        const estMinsToNext = Math.max(1, Math.round(state.nextEtaSec / 60));

        trains.push({
          id: `${corridor.id}-${direction}-${dep.departureMin}`,
          corridorKey: corridor.key,
          corridorId: corridor.id,
          corridorName: corridor.shortName,
          color: corridor.hex,
          direction,
          directionLabel: dirLabel,
          departureTime: dep.time12,
          departureMin: dep.departureMin,
          elapsedMins: Math.round(elapsedSec / 60),
          progressPct: Math.round((elapsedSec / totalSec) * 100),
          segmentProgressPct: state.segmentProgressPct,
          lat: pos.lat,
          lng: pos.lng,
          bearingDeg: pos.bearingDeg,
          previousStation: state.prevStation?.name || 'Terminal',
          nextStation: state.nextStation?.name || 'Terminal',
          estimatedMinutesToNext: estMinsToNext,
          speedKmh: state.speedKmh,
          isDwelling: state.isDwelling,
          isSpeedRestricted: state.isSpeedRestricted,
          phase: dep.phase || status.phase,
          headwayMin: dep.headwayMin || status.headwayMin,
          isShortLoop: false,
          isEstimated: true,
          isPostCloseInTransit: !status.isOpen
        });
      });
    };

    processDirection(depsA, tableA, 'A');
    processDirection(depsB, tableB, 'B');

    // Weekday Peak Blue Line short-loops: evaluate each dispatched peak loop until journey completion
    // (does NOT hide trains when current clock ticks past 11:00 AM / 20:00 PM)
    if (corridor.key === 'line1') {
      const shortLoopsByDir = buildBlueLineShortLoopDepartures(
        corridor,
        dayType,
        depsA,
        depsB,
        status.sched?.shortLoop
      );

      ['A', 'B'].forEach(dir => {
        if (directionFilter !== 'all' && directionFilter !== dir) return;
        const reverse = dir === 'B';
        const table = reverse ? tableB : tableA;
        const dirLabel = reverse
          ? 'Alandur → Washermenpet (Short Loop)'
          : 'Washermenpet → Alandur (Short Loop)';

        shortLoopsByDir[dir].forEach(sl => {
          const elapsedLoopSec = nowSec - sl.loopStartSec;
          if (elapsedLoopSec < 0 || elapsedLoopSec > sl.loopDurationSec) return;

          // Map loop elapsed time cleanly into the main-line station timetable offset
          const corridorElapsedSec = sl.originDepartureBaseSec + elapsedLoopSec;
          const state = resolveTrainStateAtElapsed(table, corridorElapsedSec, reverse);
          const pos = interpolateAlongTrack(geom, state.corridorFrac, reverse);
          const estMinsToNext = Math.max(1, Math.round(state.nextEtaSec / 60));

          trains.push({
            id: sl.id,
            corridorKey: 'line1',
            corridorId: '01',
            corridorName: 'Blue Line (Short Loop)',
            color: '#2563eb',
            direction: dir,
            directionLabel: dirLabel,
            departureTime: formatMinutes12h(Math.round(sl.loopStartSec / 60)),
            departureMin: Math.round(sl.loopStartSec / 60),
            elapsedMins: Math.round(elapsedLoopSec / 60),
            progressPct: Math.round((elapsedLoopSec / sl.loopDurationSec) * 100),
            segmentProgressPct: state.segmentProgressPct,
            lat: pos.lat,
            lng: pos.lng,
            bearingDeg: pos.bearingDeg,
            previousStation: state.prevStation?.name || 'Washermenpet',
            nextStation: state.nextStation?.name || 'Alandur',
            estimatedMinutesToNext: estMinsToNext,
            speedKmh: state.speedKmh,
            isDwelling: state.isDwelling,
            isSpeedRestricted: state.isSpeedRestricted,
            phase: 'Peak',
            headwayMin: 3,
            isShortLoop: true,
            isEstimated: true,
            isPostCloseInTransit: false
          });
        });
      });
    }
  });

  return {
    ...TRACKING_META,
    dayType,
    istTimeFormatted: formatMinutes12h(nowMins),
    istMinutes: nowMins,
    corridorStatuses,
    trains
  };
}

export function getCorridorStationSequence(corridorKey = 'line1') {
  const geom = CORRIDOR_GEOMETRIES[corridorKey] || CORRIDOR_GEOMETRIES.line1;
  return (geom?.stations || []).map((st, idx) => ({
    ...st,
    index: idx
  }));
}

function formatEtaShort(etaSec) {
  if (etaSec <= 0) return 'Now';
  if (etaSec <= 40) return 'Arriving';
  return `${Math.ceil(etaSec / 60)} min`;
}

function formatEtaClock(etaSec) {
  if (etaSec <= 0) return 'At platform';
  const mins = Math.floor(etaSec / 60);
  const secs = Math.floor(etaSec % 60);
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

/**
 * Shared second-accurate directional station arrival engine (includes Weekday Peak Blue short-loops).
 * Used identically by both LiveTrainsView (getStationRailWindow) and MetroMapView (getStationUpcomingEstimates).
 */
function computeStationDirectionArrivals({
  corridor,
  dir,
  dayType,
  status,
  targetNorm,
  nowSec
}) {
  const dirReverse = dir === 'B';
  const table = getDirectionalTimeTable(corridor, dirReverse);
  const dirEntries = table.entries;
  const dirTargetIdx = Math.max(0, dirEntries.findIndex(st => st.normName === targetNorm));
  const dirSt = dirEntries[dirTargetIdx] || dirEntries[0];
  const travelToStationSec = dirSt?.arrivalSec ?? 0;
  const stationDwellSec = dirSt?.dwellSec || 40;

  const buildArrivalInfo = (baseObj, elapsedAlongDirSec) => {
    let stopsAway = 0;
    let locationText = 'At platform';
    const hasDeparted = elapsedAlongDirSec >= 0;

    if (baseObj.etaSec > 0 && dirTargetIdx > 0) {
      if (!hasDeparted) {
        stopsAway = dirTargetIdx;
        locationText = `Departs ${dirEntries[0].name} soon`;
      } else {
        const trainState = resolveTrainStateAtElapsed(table, elapsedAlongDirSec, dirReverse);
        const prevIdx = trainState.prevStation?.index ?? 0;
        stopsAway = Math.max(0, dirTargetIdx - prevIdx);
        const curStName = trainState.prevStation?.name || dirEntries[0].name;
        const nextStName = trainState.nextStation?.name || dirSt.name;

        if (baseObj.etaSec <= 40) {
          locationText = `Entering ${dirSt.name}`;
        } else if (trainState.isDwelling) {
          locationText = `At ${curStName} · ${stopsAway} ${stopsAway === 1 ? 'stop' : 'stops'} away`;
        } else if (stopsAway <= 1) {
          locationText = `Between ${curStName} & ${dirSt.name}`;
        } else {
          locationText = `Between ${curStName} & ${nextStName} · ${stopsAway} stops away`;
        }
      }
    }

    return {
      ...baseObj,
      hasDeparted,
      elapsedAlongDirSec,
      etaMinCeil: baseObj.etaSec <= 0 ? 0 : Math.ceil(baseObj.etaSec / 60),
      etaLabel: formatEtaShort(baseObj.etaSec),
      etaExactClock: formatEtaClock(baseObj.etaSec),
      stopsAway,
      locationText
    };
  };

  const deps = getCorridorDeparturesForDirection(corridor, dir, dayType);
  const list = [];

  deps.forEach(d => {
    const originDepSec = d.departureMin * 60;
    const arrivalSec = originDepSec + travelToStationSec;
    const etaSec = arrivalSec - nowSec;
    const elapsedAlongDirSec = nowSec - originDepSec;

    // Include approaching trains and dwelling trains within platform dwell window
    if (etaSec > -stationDwellSec) {
      list.push(
        buildArrivalInfo(
          {
            id: `${corridor.id}-${dir}-${d.departureMin}`,
            originDepSec,
            departureMin: d.departureMin,
            terminalDeparture: d.time12,
            arrivalSec,
            arrivalTime12: formatMinutes12h(Math.round(arrivalSec / 60)),
            etaSec,
            isShortLoop: false
          },
          elapsedAlongDirSec
        )
      );
    }
  });

  // Include corrected Blue Line Weekday Peak Washermenpet <-> Alandur short-loop departures
  if (corridor.key === 'line1' && dayType === 'weekday' && status.sched?.shortLoop?.available) {
    const baseDepsA = dir === 'A' ? deps : [];
    const baseDepsB = dir === 'B' ? deps : [];
    const slMap = buildBlueLineShortLoopDepartures(
      corridor,
      dayType,
      baseDepsA,
      baseDepsB,
      status.sched.shortLoop
    );
    const slList = slMap[dir] || [];
    const swaPos = dirEntries.findIndex(st => st.id === 'SWA');
    const salPos = dirEntries.findIndex(st => st.id === 'SAL1');
    const minLoop = Math.min(swaPos, salPos);
    const maxLoop = Math.max(swaPos, salPos);

    if (dirTargetIdx >= minLoop && dirTargetIdx <= maxLoop) {
      slList.forEach(sl => {
        const offsetWithinLoopSec = travelToStationSec - sl.originDepartureBaseSec;
        if (offsetWithinLoopSec < 0) return;

        const slArrivalSec = sl.loopStartSec + offsetWithinLoopSec;
        const etaSec = slArrivalSec - nowSec;
        const elapsedLoopSec = nowSec - sl.loopStartSec;
        const elapsedAlongDirSec = sl.originDepartureBaseSec + elapsedLoopSec;

        if (etaSec > -stationDwellSec) {
          list.push(
            buildArrivalInfo(
              {
                id: sl.id,
                originDepSec: sl.loopStartSec,
                departureMin: Math.round(sl.loopStartSec / 60),
                terminalDeparture: formatMinutes12h(Math.round(sl.loopStartSec / 60)),
                arrivalSec: slArrivalSec,
                arrivalTime12: formatMinutes12h(Math.round(slArrivalSec / 60)),
                etaSec,
                isShortLoop: true
              },
              elapsedAlongDirSec
            )
          );
        }
      });
    }
  }

  list.sort((a, b) => a.etaSec - b.etaSec);

  const firstMorningDep = deps[0]?.departureMin ?? 300;
  const firstArrivalAtStation12 = formatMinutes12h(
    Math.round(firstMorningDep + travelToStationSec / 60)
  );

  return { list, firstArrivalAtStation12, stationDwellSec };
}

/**
 * Focused 5-stop horizontal rail window (centered at selected station when away from terminals)
 * + synchronized dwell-aware ETA & smooth gliding train positions (in seconds).
 */
export function getStationRailWindow({
  corridorKey = 'line1',
  stationName,
  direction = 'A', // 'A' (forward along corridor) | 'B' (reverse)
  dayTypeOverride = null,
  now = new Date()
} = {}) {
  const corridor =
    CORRIDOR_TIMINGS.find(c => c.key === corridorKey || c.id === corridorKey) || CORRIDOR_TIMINGS[0];
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const status = getLiveCorridorStatus(corridor, dayType, now);

  const primaryTable = getDirectionalTimeTable(corridor, direction === 'B');
  const orderedStations = primaryTable.entries;

  const targetNorm = normalizeStationName(stationName);
  let stIdx = orderedStations.findIndex(s => s.normName === targetNorm);
  if (stIdx < 0) stIdx = Math.min(orderedStations.length - 1, Math.floor(orderedStations.length / 2));

  // Center selected station in slot 2 ([stIdx-2, stIdx-1, stIdx, stIdx+1, stIdx+2]), clamped at terminals
  let startIdx = stIdx - 2;
  if (startIdx + 4 >= orderedStations.length) startIdx = Math.max(0, orderedStations.length - 5);
  if (startIdx < 0) startIdx = 0;

  const windowStations = orderedStations.slice(startIdx, startIdx + 5).map((st, i) => ({
    ...st,
    slotIndex: i,
    isSelected: startIdx + i === stIdx,
    isOrigin: stIdx === 0 && i === 0,
    isTerminus: startIdx + i === orderedStations.length - 1
  }));

  const selectedSlotIdx = windowStations.findIndex(s => s.isSelected);
  const nowSec = getExactISTSeconds(now);

  const primaryRes = computeStationDirectionArrivals({
    corridor,
    dir: direction,
    dayType,
    status,
    targetNorm,
    nowSec
  });
  const oppDir = direction === 'A' ? 'B' : 'A';
  const oppRes = computeStationDirectionArrivals({
    corridor,
    dir: oppDir,
    dayType,
    status,
    targetNorm,
    nowSec
  });
  const arrivalsPrimary = primaryRes.list;
  const arrivalsOpposite = oppRes.list;

  // Segment travel labels directly from station-to-station timetable
  const segmentLabels = [];
  for (let i = 0; i < windowStations.length - 1; i++) {
    const hopSec = Math.max(60, windowStations[i + 1].arrivalSec - windowStations[i].departureSec);
    segmentLabels.push(`~${Math.max(1, Math.round(hopSec / 60))}m`);
  }

  // Piecewise mapping using station cumulative travel-time offsets onto the 5 visual slots [0..N-1]
  // Guarantees dwelling train sits dead-center on its station node & etaSec === 0 lands on "You are here"
  const windowArrivalSecs = windowStations.map(st => st.arrivalSec);
  const mapElapsedToSlot = (elapsedAlongDirSec) => {
    const lastIdx = windowStations.length - 1;
    if (lastIdx < 1) return 0;

    if (elapsedAlongDirSec < windowStations[0].arrivalSec) {
      const hop0 = Math.max(30, windowStations[1].arrivalSec - windowStations[0].departureSec);
      return (elapsedAlongDirSec - windowStations[0].arrivalSec) / hop0;
    }

    const lastSt = windowStations[lastIdx];
    if (elapsedAlongDirSec >= lastSt.arrivalSec) {
      const prevSt = windowStations[lastIdx - 1];
      const hopEnd = Math.max(30, lastSt.arrivalSec - prevSt.departureSec);
      return lastIdx + (elapsedAlongDirSec - lastSt.arrivalSec) / hopEnd;
    }

    for (let i = 0; i < lastIdx; i++) {
      const cur = windowStations[i];
      const nxt = windowStations[i + 1];
      if (elapsedAlongDirSec >= cur.arrivalSec && elapsedAlongDirSec <= cur.departureSec) {
        return i;
      }
      if (elapsedAlongDirSec >= cur.departureSec && elapsedAlongDirSec <= nxt.arrivalSec) {
        const hop = Math.max(1, nxt.arrivalSec - cur.departureSec);
        const u = (elapsedAlongDirSec - cur.departureSec) / hop;
        return i + computeTrapezoidalMotion(u, 1, 1, TRAPEZOID_ALPHA).distFrac;
      }
    }
    return 0;
  };

  // Evaluate visible trains independently of departure-cutoff status so already-dispatched last trains stay visible
  const visibleTrains = [];
  if (windowStations.length >= 2) {
    arrivalsPrimary.slice(0, 8).forEach(arr => {
      // Do not show trains on the rail before their origin departure (except final 45s countdown at terminus)
      if (!arr.hasDeparted && arr.originDepSec - nowSec > 45) return;

      const localSlotFloat = mapElapsedToSlot(arr.elapsedAlongDirSec);
      if (localSlotFloat >= -0.05 && localSlotFloat <= windowStations.length - 0.95) {
        const clampedPct = Math.max(0, Math.min(100, (localSlotFloat / (windowStations.length - 1)) * 100));
        const isDwelling = arr.etaSec <= 0 && arr.etaSec > -primaryRes.stationDwellSec;
        const isApproaching = arr.etaSec > 0 && arr.etaSec <= 45;

        visibleTrains.push({
          id: arr.id,
          pct: clampedPct,
          etaSec: arr.etaSec,
          etaLabel: arr.etaLabel,
          etaExactClock: arr.etaExactClock,
          arrivalTime12: arr.arrivalTime12,
          isDwelling,
          isApproaching,
          isShortLoop: arr.isShortLoop
        });
      }
    });
  }

  return {
    ...TRACKING_META,
    corridor,
    dayType,
    status,
    direction,
    directionLabel: direction === 'B' ? corridor.dirBLabel : corridor.dirALabel,
    oppositeLabel: direction === 'B' ? corridor.dirALabel : corridor.dirBLabel,
    destinationName:
      direction === 'B'
        ? corridor.dirBLabel.split('→').pop()?.trim()
        : corridor.dirALabel.split('→').pop()?.trim(),
    oppositeDestName:
      direction === 'B'
        ? corridor.dirALabel.split('→').pop()?.trim()
        : corridor.dirBLabel.split('→').pop()?.trim(),
    windowStations,
    windowArrivalSecs,
    segmentLabels,
    selectedSlotIdx,
    selectedStation: orderedStations[stIdx] || null,
    orderedStations,
    visibleTrains,
    hasInTransitPostClose: !status.isOpen && (visibleTrains.length > 0 || arrivalsPrimary.some(a => a.hasDeparted)),
    upcoming: arrivalsPrimary.slice(0, 3),
    oppositeNext: arrivalsOpposite[0] || null,
    nextOpeningTime12: primaryRes.firstArrivalAtStation12,
    oppositeOpeningTime12: oppRes.firstArrivalAtStation12
  };
}

/**
 * Upcoming schedule-based train departures/arrivals for a specific station in both directions.
 * Uses the exact same second-accurate computeStationDirectionArrivals engine (including short-loops)
 * as getStationRailWindow so Map Inspector and Live Trains View never disagree.
 */
export function getStationUpcomingEstimates(
  stationName,
  lineKey = null,
  dayTypeOverride = null,
  now = new Date()
) {
  const dayType = dayTypeOverride || getISTScheduleDayType(now);
  const nowSec = getExactISTSeconds(now);
  const targetNorm = normalizeStationName(stationName);

  const matchingCorridors = CORRIDOR_TIMINGS.filter(corridor => {
    if (lineKey && lineKey !== 'all' && corridor.key !== lineKey && corridor.key !== 'intercorridor') {
      return false;
    }
    const geom = CORRIDOR_GEOMETRIES[corridor.key];
    return geom?.stations?.some(s => s.normName === targetNorm);
  });

  const entries = [];

  matchingCorridors.forEach(corridor => {
    const status = getLiveCorridorStatus(corridor, dayType, now);
    const resA = computeStationDirectionArrivals({
      corridor,
      dir: 'A',
      dayType,
      status,
      targetNorm,
      nowSec
    });
    const resB = computeStationDirectionArrivals({
      corridor,
      dir: 'B',
      dayType,
      status,
      targetNorm,
      nowSec
    });

    const formatForCard = (list) =>
      list.slice(0, 2).map(u => ({
        time12: u.arrivalTime12,
        inMinutes: u.etaMinCeil,
        terminalDeparture: u.terminalDeparture,
        isShortLoop: u.isShortLoop
      }));

    entries.push({
      corridorKey: corridor.key,
      corridorName: corridor.shortName,
      color: corridor.hex,
      dotClass: corridor.dotClass,
      dirALabel: corridor.dirALabel,
      dirBLabel: corridor.dirBLabel,
      status,
      upcomingDirA: formatForCard(resA.list),
      upcomingDirB: formatForCard(resB.list)
    });
  });

  return {
    ...TRACKING_META,
    dayType,
    stationName,
    corridors: entries
  };
}
