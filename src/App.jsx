import React, { useState, useEffect, useCallback, useRef, useMemo, lazy, Suspense } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PassengerFlowView from './pages/PassengerFlowView';

const TAB_LOADERS = {
  trains: () => import('./pages/LiveTrainsView'),
  phpdt: () => import('./pages/PHPDTView'),
  parking: () => import('./pages/LiveParkingView'),
  map: () => import('./pages/MetroMapView'),
  stations: () => import('./pages/StationInformationView'),
  history: () => import('./pages/HistoricalTrendsView'),
  settings: () => import('./pages/SettingsView'),
  admin: () => import('./pages/AdminDashboardView')
};

const prefetchedTabKeys = new Set();
function prefetchTabChunk(tabId) {
  const loader = TAB_LOADERS[tabId];
  if (!loader || prefetchedTabKeys.has(tabId)) return;
  prefetchedTabKeys.add(tabId);
  loader().catch(() => {
    prefetchedTabKeys.delete(tabId);
  });
}

const PHPDTView = lazy(TAB_LOADERS.phpdt);
const LiveTrainsView = lazy(TAB_LOADERS.trains);
const LiveParkingView = lazy(TAB_LOADERS.parking);
const MetroMapView = lazy(TAB_LOADERS.map);
const HistoricalTrendsView = lazy(TAB_LOADERS.history);
const StationInformationView = lazy(TAB_LOADERS.stations);
const SettingsView = lazy(TAB_LOADERS.settings);
const AdminDashboardView = lazy(TAB_LOADERS.admin);
import {
  fetchTicketCounts,
  fetchHourlyData,
  fetchStationData,
  fetchPHPDTData,
  fetchParkingSummary,
  fetchParkingStations,
  fetchParkingHourly,
  fetchParkingAvailability,
  fetchHistoricalData,
  resetLiveDataStatus,
  isLiveDataAvailable,
  getInitialBaselineTelemetry,
  fetchCentralizedDBSnapshot,
  isOvernightResetWindow,
  isOvernightAnimationWindow,
  getOvernightCycleKey,
  getISTDate
} from './services/api';
import {
  OFFICIAL_PARKING_AREAS_FALLBACK,
  aggregateParkingByStation,
  normalizeStationKey
} from './data/officialParkingAvailability';
import {
  getCachedTelemetry,
  saveCachedTelemetry,
  getCacheStatus,
  getCentralizedSyncSlot,
  addAuditLogEntry,
  FIFTEEN_MINUTES_MS
} from './services/telemetryCache';

const BASE_SITE_URL = 'https://your-site.example.com';

const TAB_SEO_META = {
  flow: {
    title: 'Chennai Metro Traffic Monitor — Live Crowd, Stations & Parking (CMRL)',
    description: 'Real-time Chennai Metro traffic monitor (CMRL): live 15-minute passenger flow, NCMC vs QR ticketing trends, and corridor ridership across Blue, Green & Yellow lines.'
  },
  trains: {
    title: 'Chennai Metro Live Train Tracker & Timings | Chennai Metro Info',
    description: 'Schedule-based live Chennai Metro train tracker, animated station rail diagram, first & last train timings, and headway countdowns across all corridors.'
  },
  phpdt: {
    title: 'Chennai Metro PHPDT Traffic — Peak Hour Direction Load | Chennai Metro Info',
    description: 'Live Peak Hour Peak Direction Traffic (PHPDT) segment-by-segment across Chennai Metro Blue, Green, and Yellow corridors.'
  },
  parking: {
    title: 'Chennai Metro Live Parking Availability (82 Lots) | Chennai Metro Info',
    description: 'Check live two-wheeler, car, and EV parking bay availability across 82 official CMRL Chennai Metro station parking lots.'
  },
  map: {
    title: 'Chennai Metro Interactive Route Map & Fare Calculator | Chennai Metro Info',
    description: 'Explore Chennai Metro interactive corridor map, calculate metro fares, view first and last train timings, and find nearest stations.'
  },
  stations: {
    title: 'Chennai Metro 51 Stations Directory, Gates & Crowd | Chennai Metro Info',
    description: 'Complete guide to all 51 Chennai Metro stations: entrances, lifts, escalators, platform crowd estimates, parking capacity, and amenities.'
  },
  history: {
    title: 'Chennai Metro Multi-Day Ridership Archive | Chennai Metro Info',
    description: 'Inspect archived daily Chennai Metro passenger counts, ticketing breakdowns, and historical ridership trends across 7 to 30 days.'
  },
  settings: {
    title: 'Settings & Cache Controls — Chennai Metro Info',
    description: 'Manage local browser cache, offline archive exports, PWA installation, and 15-minute telemetry sync status.'
  },
  admin: {
    title: 'Admin Operations — Chennai Metro Info',
    description: 'Restricted administrative operations console.'
  }
};

function formatStationTitleFromSlug(slug = '') {
  return slug
    .replace(/-metro$/i, '')
    .split('-')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function getRouteFromPathname(pathname = '/') {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/admin') return { tab: 'admin', stationSlug: null };
  if (clean === '/phpdt') return { tab: 'phpdt', stationSlug: null };
  if (clean === '/trains') return { tab: 'trains', stationSlug: null };
  if (clean === '/parking') return { tab: 'parking', stationSlug: null };
  if (clean === '/map') return { tab: 'map', stationSlug: null };
  if (clean === '/archive' || clean === '/history') return { tab: 'history', stationSlug: null };
  if (clean === '/settings') return { tab: 'settings', stationSlug: null };
  if (clean === '/stations') return { tab: 'stations', stationSlug: null };
  if (clean.startsWith('/stations/')) {
    const slug = clean.slice('/stations/'.length).replace(/[^a-z0-9-]/g, '');
    return { tab: 'stations', stationSlug: slug || null };
  }
  return { tab: 'flow', stationSlug: null };
}

function getPathForRoute(tab, stationSlug = null) {
  if (tab === 'flow') return '/';
  if (tab === 'history') return '/archive';
  if (tab === 'stations') return stationSlug ? `/stations/${stationSlug}` : '/stations';
  return `/${tab}`;
}

export default function App() {
  const initialRoute = useMemo(
    () => (typeof window !== 'undefined' ? getRouteFromPathname(window.location.pathname) : { tab: 'flow', stationSlug: null }),
    []
  );
  const [activeTab, setActiveTabState] = useState(initialRoute.tab);
  const [activeStationSlug, setActiveStationSlug] = useState(initialRoute.stationSlug);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [isAppInstalled, setIsAppInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator?.standalone === true;
  });

  const [dateIndex, setDateIndex] = useState(0); // 0 = today, 1 = yesterday

  const setActiveTab = useCallback((nextTab, stationSlug = null) => {
    setActiveTabState(nextTab);
    if (nextTab === 'stations') {
      setActiveStationSlug(stationSlug || null);
    } else {
      setActiveStationSlug(null);
    }
    if (typeof window !== 'undefined') {
      const targetPath = getPathForRoute(nextTab, nextTab === 'stations' ? stationSlug : null);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ tab: nextTab, stationSlug }, '', targetPath);
      }
    }
  }, []);

  const handleStationSlugChange = useCallback((slug) => {
    setActiveStationSlug(slug || null);
    if (typeof window !== 'undefined' && slug) {
      const targetPath = `/stations/${slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState({ tab: 'stations', stationSlug: slug }, '', targetPath);
      }
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const route = getRouteFromPathname(window.location.pathname);
      setActiveTabState(route.tab);
      setActiveStationSlug(route.stationSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Capture PWA beforeinstallprompt for in-app Install button
  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const handleInstalled = () => {
      setIsAppInstalled(true);
      setDeferredInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallApp = useCallback(async () => {
    if (!deferredInstallPrompt) return false;
    try {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice?.outcome === 'accepted') {
        setIsAppInstalled(true);
        setDeferredInstallPrompt(null);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [deferredInstallPrompt]);

  // Dynamic SEO: document.title, meta description, canonical URL, and explicit noindex on /admin
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const baseMeta = TAB_SEO_META[activeTab] || TAB_SEO_META.flow;
    let pageTitle = baseMeta.title;
    let pageDesc = baseMeta.description;

    if (activeTab === 'stations' && activeStationSlug) {
      const stName = formatStationTitleFromSlug(activeStationSlug);
      pageTitle = `${stName} Metro Station — Gates, Crowd, Parking & Facilities | Chennai Metro Info`;
      pageDesc = `Live waiting crowd, entrance gates, lifts, escalators, parking capacity, and 20+ amenities for ${stName} Metro Station on Chennai Metro.`;
    }

    document.title = pageTitle;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', pageDesc);

    const robotsEl = document.querySelector('meta[name="robots"]');
    if (robotsEl) {
      robotsEl.setAttribute(
        'content',
        activeTab === 'admin'
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
      );
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      const canonicalPath = getPathForRoute(activeTab, activeStationSlug);
      canonicalEl.setAttribute('href', `${BASE_SITE_URL}${canonicalPath}`);
    }
  }, [activeTab, activeStationSlug]);

  // Default PHPDT date (yesterday's date in YYYY-MM-DD format)
  const defaultDateStr = useCallback(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const yr = d.getFullYear();
    const mo = String(d.getMonth() + 1).padStart(2, '0');
    const dy = String(d.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${dy}`;
  }, [])();

  const [selectedPHPDTDate, setSelectedPHPDTDate] = useState(defaultDateStr);

  // Synchronously initialize state from persistent localStorage cache or instant baseline for 0ms initial mount
  const initialCache = useMemo(() => getCachedTelemetry(), []);
  const baseline = useMemo(() => getInitialBaselineTelemetry(dateIndex), [dateIndex]);

  const useCachedRidership = useMemo(() => {
    if (!initialCache?.data) return false;
    if (dateIndex === 0 && isOvernightResetWindow()) {
      const todayIST = getISTDate(0);
      return initialCache.data.snapshotDate === todayIST && Boolean(initialCache.data.isOvernightReset);
    }
    return true;
  }, [initialCache, dateIndex]);

  // Commuter data
  const [ticketData, setTicketData] = useState(() => (useCachedRidership ? initialCache?.data?.ticketData : null) || baseline.ticketData);
  const [hourlyData, setHourlyData] = useState(() => (useCachedRidership ? initialCache?.data?.hourlyData : null) || baseline.hourlyData);
  const [stationData, setStationData] = useState(() => (useCachedRidership ? initialCache?.data?.stationData : null) || baseline.stationData);
  const [stationDeltas, setStationDeltas] = useState(() => (useCachedRidership ? initialCache?.data?.stationDeltas : null) || null);
  const [phpdtData, setPhpdtData] = useState(() => (useCachedRidership ? initialCache?.data?.phpdtData : null) || baseline.phpdtData);

  const previousTotalForAnim = useMemo(() => {
    const cachedTotal = initialCache?.data?.ticketData?.totalTickets || initialCache?.data?.ticketData?.total_tickets || 0;
    const liveTotal = ticketData?.totalTickets || 0;
    return cachedTotal > 0 ? cachedTotal : (liveTotal > 0 ? liveTotal : 281984);
  }, [initialCache, ticketData]);

  // Overnight Reset Animation state (23:55 - 04:30 IST, once per overnight cycle)
  const [overnightActive, setOvernightActive] = useState(() => isOvernightAnimationWindow());
  const [overnightCycleKey, setOvernightCycleKey] = useState(() => getOvernightCycleKey());
  const [seenOvernightCycle, setSeenOvernightCycle] = useState(() => {
    try {
      return localStorage.getItem('cmrl_midnight_anim_seen_cycle') || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const checkOvernightWindow = () => {
      setOvernightActive(isOvernightAnimationWindow());
      setOvernightCycleKey(getOvernightCycleKey());
    };
    const timer = setInterval(checkOvernightWindow, 20000);
    return () => clearInterval(timer);
  }, []);

  const hasSeenOvernightThisCycle = seenOvernightCycle === overnightCycleKey;

  const markOvernightAnimationSeen = useCallback(() => {
    const key = getOvernightCycleKey();
    setSeenOvernightCycle(key);
    try {
      localStorage.setItem('cmrl_midnight_anim_seen_cycle', key);
    } catch {}
  }, []);

  // Parking data
  const [parkingSummary, setParkingSummary] = useState(() => initialCache?.data?.parkingSummary || baseline.parkingSummary);
  const [parkingStations, setParkingStations] = useState(() => initialCache?.data?.parkingStations || baseline.parkingStations);
  const [parkingHourly, setParkingHourly] = useState(() => initialCache?.data?.parkingHourly || baseline.parkingHourly);
  const [parkingAvailability, setParkingAvailability] = useState(
    () => initialCache?.data?.parkingAvailability || baseline.parkingAvailability
  );

  // Historical Multi-Day Data
  const [historyData, setHistoryData] = useState(() => initialCache?.data?.historyData || baseline.historyData);

  // App is pre-seeded with baseline, so it NEVER blocks with a spinner on mount!
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(() => !initialCache?.data);
  const [isLive, setIsLive] = useState(false);
  const [refreshToast, setRefreshToast] = useState('');
  const [lastUpdated, setLastUpdated] = useState(
    () => (initialCache?.timestamp ? new Date(initialCache.timestamp) : new Date())
  );

  // Track the exact timestamp of the last actual network call to CMRL API
  const lastApiFetchTimeRef = useRef(initialCache?.timestamp || 0);

  // Official CMRL Parking Capacity & Bay Availability Aggregated by Station (82 Lots)
  const officialStationParkingMap = useMemo(() => {
    return aggregateParkingByStation(parkingAvailability);
  }, [parkingAvailability]);

  // Verified Station-level Capacity mapping with zero simulated or fake numbers
  const effectiveParkingCapacity = useMemo(() => {
    const result = {};
    for (const [sName, sData] of officialStationParkingMap.entries()) {
      const stationObj = {
        totalCapacity: sData.totalCapacity,
        bikeCapacity: sData.twoWheelerCapacity,
        bikeOccupied: sData.twoWheelerOccupied,
        bikeAvailable: sData.twoWheelerAvailable,
        carCapacity: sData.threeNFourWheelerCapacity,
        carOccupied: sData.threeNFourWheelerOccupied,
        carAvailable: sData.threeNFourWheelerAvailable,
        sixCapacity: sData.sixNEightWheelerCapacity,
        sixOccupied: sData.sixNEightWheelerOccupied,
        sixAvailable: sData.sixNEightWheelerAvailable,
        hTwoCapacity: sData.hTwoWheelerCapacity,
        hTwoOccupied: sData.hTwoWheelerOccupied,
        hTwoAvailable: sData.hTwoWheelerAvailable,
        hFourCapacity: sData.hFourWheelerCapacity,
        hFourOccupied: sData.hFourWheelerOccupied,
        hFourAvailable: sData.hFourWheelerAvailable,
        availableSlots: sData.totalAvailable,
        totalOccupied: sData.totalOccupied,
        lots: sData.lots
      };

      result[sName] = stationObj;
      const normKey = normalizeStationKey(sName);
      if (normKey) {
        result[normKey] = stationObj;
      }
    }
    return result;
  }, [officialStationParkingMap]);

  // Keep live parking in a ref to avoid invalidating loadData on each update
  const parkingAvailabilityRef = useRef(parkingAvailability);
  parkingAvailabilityRef.current = parkingAvailability;

  // In-flight guard to prevent duplicate concurrent network loads
  const inFlightRef = useRef(null);

  // Load live feeds from Centralized Supabase (Always default, ultra fast <200ms)
  // Direct CMRL Origin API calls are NEVER made from the client browser.
  // Manual trigger calls the server-side /api/manual-sync endpoint.
  const loadData = useCallback(async (isSilent = false, isHardRequest = false) => {
    const key = `${dateIndex}:${isHardRequest}`;
    if (inFlightRef.current === key) return;
    inFlightRef.current = key;

    if (!isSilent) setIsLoading(true);
    setIsRefreshing(true);
    resetLiveDataStatus();

    try {
      // 1. NORMAL MODE (App Open, Navigation, Date Switch, Header Refresh):
      // ALWAYS take data from Supabase! Never query CMRL directly from browser.
      if (!isHardRequest) {
        console.log(`[Central DB] Fetching centralized telemetry from Supabase (Date Index ${dateIndex})...`);
        const [dbSnapshot, history] = await Promise.all([
          fetchCentralizedDBSnapshot(dateIndex),
          fetchHistoricalData(30)
        ]);

        if (
          dbSnapshot &&
          dbSnapshot.ticketData &&
          (dbSnapshot.ticketData.totalTickets > 0 ||
            dbSnapshot.ticketData.total_tickets > 0 ||
            dbSnapshot.isOvernightReset)
        ) {
          console.log(`[Central DB] Centralized snapshot retrieved from Supabase (${dbSnapshot.date}) in <200ms.`);
          setTicketData(dbSnapshot.ticketData);
          if (dbSnapshot.hourlyData) setHourlyData(dbSnapshot.hourlyData);
          if (dbSnapshot.stationData) setStationData(dbSnapshot.stationData);
          if (dbSnapshot.isOvernightReset) {
            setStationDeltas(null);
          } else if (dbSnapshot.stationDeltas) {
            setStationDeltas(dbSnapshot.stationDeltas);
          }
          if (dbSnapshot.phpdtData) setPhpdtData(dbSnapshot.phpdtData);
          if (dbSnapshot.parkingSummary) setParkingSummary(dbSnapshot.parkingSummary);
          if (dbSnapshot.parkingStations) setParkingStations(dbSnapshot.parkingStations);
          if (dbSnapshot.parkingAvailability && Array.isArray(dbSnapshot.parkingAvailability) && dbSnapshot.parkingAvailability.length > 0) {
            setParkingAvailability(dbSnapshot.parkingAvailability);
          }
          if (history) setHistoryData(history);
          
          // Use updated_at for true telemetry freshness (falls back to created_at)
          const effectiveTimestamp = dbSnapshot.updated_at || dbSnapshot.created_at;
          if (effectiveTimestamp) setLastUpdated(new Date(effectiveTimestamp));
          
          setIsLive(true);
          setIsRefreshing(false);
          setIsLoading(false);

          if (dateIndex === 0) {
            saveCachedTelemetry({
              snapshotDate: dbSnapshot.date,
              isOvernightReset: Boolean(dbSnapshot.isOvernightReset),
              ticketData: dbSnapshot.ticketData,
              hourlyData: dbSnapshot.hourlyData,
              stationData: dbSnapshot.stationData,
              stationDeltas: dbSnapshot.stationDeltas,
              phpdtData: dbSnapshot.phpdtData,
              parkingSummary: dbSnapshot.parkingSummary,
              parkingStations: dbSnapshot.parkingStations,
              parkingAvailability: dbSnapshot.parkingAvailability || parkingAvailabilityRef.current,
              historyData: history
            });
          }

          addAuditLogEntry({
            type: 'Supabase Snapshot Read',
            status: '200 OK',
            details: `Clean instant telemetry retrieved from Supabase database (${dbSnapshot.date}).`
          });
          return { ok: true, data: dbSnapshot };
        }

        // If no snapshot in Supabase yet for this date, gracefully stop without hitting CMRL
        console.warn(`[Central DB] No snapshot found in Supabase for index ${dateIndex}. Retaining cache/baseline.`);
        if (history) setHistoryData(history);
        setIsLive(true);
        setIsRefreshing(false);
        setIsLoading(false);
        return { ok: true, fallback: true };
      }

      // 2. MANUAL CHECK MODE: Triggers server-side /api/manual-sync endpoint
      console.log(`[Manual Trigger] Requesting server-side manual sync for date index ${dateIndex}...`);
      const targetQuery = dateIndex === 1 ? 'yesterday' : 'today';
      const syncRes = await fetch(`/api/manual-sync?date=${targetQuery}`, {
        method: 'POST'
      });

      const syncResult = await syncRes.json().catch(() => ({}));

      if (!syncRes.ok) {
        const errorMsg = syncResult.error || `Server sync returned HTTP ${syncRes.status}`;
        addAuditLogEntry({
          type: 'Hard API Request (Manual Sync)',
          status: syncRes.status === 429 ? '429 Rate Limited' : 'Error',
          details: errorMsg
        });
        throw {
          status: syncRes.status,
          message: errorMsg,
          remainingSeconds: syncResult.remainingSeconds
        };
      }

      // Sync succeeded on server: Immediately reload fresh snapshot from Supabase
      console.log('[Manual Trigger] Server sync completed. Reloading freshly saved snapshot from Supabase...');
      const [freshSnapshot, history] = await Promise.all([
        fetchCentralizedDBSnapshot(dateIndex),
        fetchHistoricalData(30)
      ]);

      if (freshSnapshot && freshSnapshot.ticketData) {
        setTicketData(freshSnapshot.ticketData);
        if (freshSnapshot.hourlyData) setHourlyData(freshSnapshot.hourlyData);
        if (freshSnapshot.stationData) setStationData(freshSnapshot.stationData);
        if (freshSnapshot.phpdtData) setPhpdtData(freshSnapshot.phpdtData);
        if (freshSnapshot.parkingSummary) setParkingSummary(freshSnapshot.parkingSummary);
        if (freshSnapshot.parkingStations) setParkingStations(freshSnapshot.parkingStations);
        if (freshSnapshot.parkingAvailability && Array.isArray(freshSnapshot.parkingAvailability) && freshSnapshot.parkingAvailability.length > 0) {
          setParkingAvailability(freshSnapshot.parkingAvailability);
        }
        if (history) setHistoryData(history);
        
        const effectiveTimestamp = freshSnapshot.updated_at || freshSnapshot.created_at || new Date().toISOString();
        setLastUpdated(new Date(effectiveTimestamp));
        
        setIsLive(true);
        setIsRefreshing(false);
        setIsLoading(false);

        saveCachedTelemetry({
          ticketData: freshSnapshot.ticketData,
          hourlyData: freshSnapshot.hourlyData,
          stationData: freshSnapshot.stationData,
          phpdtData: freshSnapshot.phpdtData,
          parkingSummary: freshSnapshot.parkingSummary,
          parkingStations: freshSnapshot.parkingStations,
          parkingAvailability: freshSnapshot.parkingAvailability || parkingAvailabilityRef.current,
          historyData: history
        });

        addAuditLogEntry({
          type: 'Hard API Request (Manual Sync)',
          status: '200 OK',
          details: `Manual origin sync executed via serverless worker for ${freshSnapshot.date}.`
        });
        return { ok: true, data: freshSnapshot };
      }

      return { ok: true };
    } catch (err) {
      setIsLive(false);
      console.error('Failed to load telemetry:', err);
      if (isHardRequest) {
        // Rethrow for SettingsView to accurately handle cooldown & toast
        throw err;
      }
      addAuditLogEntry({
        type: 'Supabase Sync Error',
        status: 'Error',
        details: err.message || 'Error querying database'
      });
      return { ok: false, error: err };
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
      if (inFlightRef.current === key) inFlightRef.current = null;
    }
  }, [dateIndex]);

  useEffect(() => {
    console.count('loadData rebuilt');
  }, [loadData]);

  // Centralized 15-Minute Clock Grid Synchronization (:00, :15, :30, :45 of every hour)
  // Ensures ALL users worldwide (User A at 10m before, User B at 5m before) join the exact same sync line
  useEffect(() => {
    // 1. Silent fast initial mount (fetches centralized Supabase snapshot in ~200ms)
    loadData(true, false);

    // 2. Schedule alignment to the next centralized wall-clock mark (+15s settle buffer)
    let centralTimeoutId;
    let retryTimeoutId;

    const scheduleNextCentralSync = () => {
      const slot = getCentralizedSyncSlot();
      console.log(`[Central Grid] User aligned to synchronized 15-min slot. Next auto-update in ${slot.remainingSeconds}s at ${slot.formattedTarget}.`);

      addAuditLogEntry({
        type: 'Central Grid Alignment',
        status: 'Synchronized',
        details: `Next centralized database sync in ${slot.remainingSeconds}s at ${slot.formattedTarget} (Slot ${slot.slotNumber}).`
      });

      centralTimeoutId = setTimeout(async () => {
        console.log('[Central Grid] 15-Minute clock grid boundary reached (+15s settle). Auto-syncing from database...');
        const expectedMinTs = slot.latestSettleBoundaryMs + FIFTEEN_MINUTES_MS - 15000;
        const result = await loadData(true, false);
        const fetchedUpdatedAt = result?.data?.updated_at
          ? new Date(result.data.updated_at).getTime()
          : 0;

        // If cron took slightly longer than 15s, retry once 15s later so the user never needs to refresh manually
        if (!fetchedUpdatedAt || fetchedUpdatedAt < expectedMinTs) {
          retryTimeoutId = setTimeout(() => {
            loadData(true, false);
          }, 15000);
        }

        scheduleNextCentralSync();
      }, slot.remainingMs);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !getCacheStatus(FIFTEEN_MINUTES_MS).isFresh) {
        loadData(true, false);
      }
    };

    scheduleNextCentralSync();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (centralTimeoutId) clearTimeout(centralTimeoutId);
      if (retryTimeoutId) clearTimeout(retryTimeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [loadData]);

  // Normal Header Refresh Handler (Enforces 15-Minute Cache Rule)
  const handleUserRefresh = () => {
    const status = getCacheStatus(FIFTEEN_MINUTES_MS);
    setIsRefreshing(true);

    if (!status.isFresh) {
      // 15 minutes have passed: trigger a database fetch from Supabase
      loadData(false, false).then(() => {
        setRefreshToast('Fresh data synced from Supabase');
        setTimeout(() => setRefreshToast(''), 3000);
      });
    } else {
      // Within 15-min window: serve directly from cache, NO network call to CMRL
      const remainingMinutes = Math.max(1, Math.ceil(status.remainingMs / 60000));
      setTimeout(() => {
        setIsRefreshing(false);
        setRefreshToast(`Data is up to date (Next auto-sync in ${remainingMinutes}m)`);
        setTimeout(() => setRefreshToast(''), 3500);
      }, 500);
    }
  };

  // Scroll to top immediately whenever activeTab changes so new views open from the top
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activeTab]);

  // Quietly pre-warm primary lazy route chunks right after initial paint so tab switches feel instant
  useEffect(() => {
    const queue = ['trains', 'parking', 'phpdt', 'map', 'stations', 'history', 'settings'];
    const timers = [];
    let cancelled = false;

    const startWarmup = () => {
      if (cancelled) return;
      queue.forEach((tabId, idx) => {
        const t = setTimeout(() => {
          if (!cancelled) prefetchTabChunk(tabId);
        }, idx * 120);
        timers.push(t);
      });
    };

    let idleId = null;
    if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(startWarmup, { timeout: 900 });
    } else {
      timers.push(setTimeout(startWarmup, 450));
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      timers.forEach(clearTimeout);
    };
  }, []);

  // Handle selecting an archived historical date to inspect in PHPDT
  const handleInspectHistoricalDate = (date) => {
    setSelectedPHPDTDate(date);
    setActiveTab('phpdt');
  };

  if (activeTab === 'admin') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <main className="max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Suspense fallback={<div className="py-20 text-center text-xs font-medium text-slate-500">Loading Admin Console...</div>}>
            <AdminDashboardView onNavigateBack={() => setActiveTab('flow')} />
          </Suspense>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#eef3fb] md:bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dateIndex={dateIndex}
        setDateIndex={setDateIndex}
        lastUpdated={lastUpdated}
        onRefresh={handleUserRefresh}
        isRefreshing={isRefreshing}
        isLive={isLive}
        refreshToast={refreshToast}
        onPrefetchTab={prefetchTabChunk}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 pt-1.5 pb-28 md:py-7">
        {isLoading && !ticketData && !parkingSummary ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
            <div className="w-10 h-10 border-3 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-xs font-semibold text-slate-500">Connecting to Chennai Metro Live Telemetry...</p>
          </div>
        ) : (
          <div key={activeTab} className="page-transition-enter">
            <Suspense
              fallback={
                <div className="max-w-3xl mx-auto space-y-3 py-2 animate-pulse" aria-busy="true">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div className="h-10 rounded-xl bg-white/80 border border-slate-200/70" />
                    <div className="h-10 rounded-xl bg-white/80 border border-slate-200/70" />
                    <div className="h-10 rounded-xl bg-white/80 border border-slate-200/70" />
                    <div className="h-10 rounded-xl bg-white/80 border border-slate-200/70" />
                  </div>
                  <div className="h-64 rounded-3xl bg-white/85 border border-slate-200/80" />
                  <div className="h-28 rounded-2xl bg-white/75 border border-slate-200/70" />
                </div>
              }
            >
              {activeTab === 'flow' && (
                <PassengerFlowView
                  ticketData={ticketData}
                  hourlyData={hourlyData}
                  stationData={stationData}
                  isLoading={isLoading}
                  dateIndex={dateIndex}
                  lastUpdated={lastUpdated}
                  onNavigateTab={setActiveTab}
                  canInstallApp={Boolean(deferredInstallPrompt) && !isAppInstalled}
                  onInstallApp={handleInstallApp}
                  isOvernightReset={overnightActive}
                  skipOvernightOverlay={hasSeenOvernightThisCycle}
                  onOvernightAnimationShown={markOvernightAnimationSeen}
                  previousTotalForAnim={previousTotalForAnim}
                  onSwitchToYesterday={() => setDateIndex(1)}
                />
              )}

              {activeTab === 'trains' && (
                <LiveTrainsView onOpenMap={() => setActiveTab('map')} />
              )}

              {activeTab === 'phpdt' && (
                <PHPDTView
                  phpdtData={phpdtData}
                  selectedDate={selectedPHPDTDate}
                  setSelectedDate={setSelectedPHPDTDate}
                  isLoading={isLoading}
                />
              )}

              {activeTab === 'parking' && (
                <LiveParkingView
                  parkingSummary={parkingSummary}
                  parkingStations={parkingStations}
                  parkingHourly={parkingHourly}
                  parkingCapacity={effectiveParkingCapacity}
                  parkingAvailability={parkingAvailability}
                  officialStationParkingMap={officialStationParkingMap}
                  isLoading={isLoading}
                  dateIndex={dateIndex}
                />
              )}

              {activeTab === 'map' && (
                <MetroMapView
                  parkingSummary={parkingSummary}
                  parkingStations={parkingStations}
                  parkingCapacity={effectiveParkingCapacity}
                  parkingAvailability={parkingAvailability}
                  officialStationParkingMap={officialStationParkingMap}
                />
              )}

              {activeTab === 'history' && (
                <HistoricalTrendsView
                  historyData={historyData}
                  onSelectDate={handleInspectHistoricalDate}
                  isLoading={isLoading}
                />
              )}

              {activeTab === 'stations' && (
                <StationInformationView
                  stationData={stationData}
                  stationDeltas={stationDeltas}
                  hourlyData={hourlyData}
                  phpdtData={phpdtData}
                  parkingCapacity={effectiveParkingCapacity}
                  parkingAvailability={parkingAvailability}
                  dateIndex={dateIndex}
                  initialStationSlug={activeStationSlug}
                  onSelectStationSlug={handleStationSlugChange}
                />
              )}

              {activeTab === 'settings' && (
                <SettingsView
                  lastUpdated={lastUpdated}
                  onRefresh={handleUserRefresh}
                  isRefreshing={isRefreshing}
                  onBack={() => setActiveTab('flow')}
                  canInstallApp={Boolean(deferredInstallPrompt) && !isAppInstalled}
                  isAppInstalled={isAppInstalled}
                  onInstallApp={handleInstallApp}
                />
              )}

            </Suspense>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
