import React, { useState, useMemo } from 'react';
import {
  Users,
  CreditCard,
  QrCode,
  Smartphone,
  Search,
  MoveRight,
  Car,
  MapPin,
  ArrowLeftRight,
  Download,
  X
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { useCallback } from 'react';
import MetricCard from '../components/MetricCard';
import MidnightMascotBanner from '../components/MidnightMascotBanner';
import { isOvernightResetWindow } from '../services/api';
import { formatHourLabel } from '../utils/timeFormat';
import {
  METRO_LINES_GEO,
  calculateDistanceKm,
  estimateCmrlFare
} from '../data/chennaiMetroGeo';
import '../chartConfig';

const CHART_FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const LINES = [
  { id: '01', label: 'Blue Line', shortLabel: 'Blue (01)', dotClass: 'bg-blue-600' },
  { id: '02', label: 'Green Line', shortLabel: 'Green (02)', dotClass: 'bg-emerald-600' },
  { id: '04', label: 'Yellow Line', shortLabel: 'Yellow (04)', dotClass: 'bg-amber-500' }
];

const LINE_COLORS = {
  '01': { bar: '#2563eb', hover: '#1d4ed8' },
  '02': { bar: '#059669', hover: '#047857' },
  '04': { bar: '#d97706', hover: '#b45309' }
};

export default function PassengerFlowView({
  ticketData,
  hourlyData,
  stationData,
  isLoading,
  dateIndex,
  lastUpdated,
  onNavigateTab,
  canInstallApp = false,
  onInstallApp,
  isOvernightReset = false,
  skipOvernightOverlay = false,
  onOvernightAnimationShown,
  previousTotalForAnim = 281984,
  onSwitchToYesterday
}) {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');
  const [ticketSearch, setTicketSearch] = useState('');
  const [activeLine, setActiveLine] = useState('01');
  const [stationSearch, setStationSearch] = useState('');
  const [dismissInstallBanner, setDismissInstallBanner] = useState(false);
  const [dismissMidnightBanner, setDismissMidnightBanner] = useState(false);
  const [midnightAnimFactor, setMidnightAnimFactor] = useState(1);

  const showMascotBanner = isOvernightReset && dateIndex === 0 && !dismissMidnightBanner;

  const handleMascotProgress = useCallback((factor) => {
    setMidnightAnimFactor(factor);
  }, []);

  // Quick Fare Lookup state (reusing METRO_LINES_GEO + estimateCmrlFare)
  const fareStations = useMemo(() => {
    const seen = new Set();
    const list = [];
    Object.values(METRO_LINES_GEO).forEach(line => {
      (line.stations || []).forEach(st => {
        if (!seen.has(st.id)) {
          seen.add(st.id);
          list.push({ id: st.id, name: st.name, lat: st.lat, lng: st.lng, lineName: line.name });
        }
      });
    });
    return list;
  }, []);

  const [fareFromId, setFareFromId] = useState('SAP'); // Airport
  const [fareToId, setFareToId] = useState('SCC1'); // Central

  const quickFareEstimate = useMemo(() => {
    const fromSt = fareStations.find(s => s.id === fareFromId);
    const toSt = fareStations.find(s => s.id === fareToId);
    if (!fromSt || !toSt || fromSt.id === toSt.id) return null;
    const km = calculateDistanceKm(fromSt.lat, fromSt.lng, toSt.lat, toSt.lng);
    const fare = estimateCmrlFare(km);
    const estMins = Math.max(4, Math.round(km * 2.1 + 3));
    return { km, fare, estMins, fromSt, toSt };
  }, [fareStations, fareFromId, fareToId]);

  const ALL_TICKET_CONFIG = [
    { key: 'noOfNCMCcard', label: 'Singara Chennai Card', category: 'cards' },
    { key: 'noOfPaperQR', label: 'Paper QR', category: 'qr' },
    { key: 'noOfSVP', label: 'SVP QR', category: 'qr' },
    { key: 'noOfMobileQR', label: 'Mobile QR', category: 'qr' },
    { key: 'noOfEventQR', label: 'Event QR', category: 'qr' },
    { key: 'noOfStaticQR', label: 'Static QR', category: 'qr' },
    { key: 'noOfWhatsAppQR', label: 'WhatsApp QR', category: 'qr' },
    { key: 'noOfPaytmQR', label: 'Paytm QR', category: 'qr' },
    { key: 'noOfPhonePeQR', label: 'PhonePe QR', category: 'qr' },
    { key: 'noOfCumtaQR', label: 'Integrated QR (CUMTA)', category: 'qr' },
    { key: 'noOfPromotionalRideQR', label: 'Promotional Ride QR', category: 'qr' },
    { key: 'noOfRedBusQR', label: 'RedBus QR (ONDC)', category: 'ondc' },
    { key: 'noOfRapidoQR', label: 'Rapido QR (ONDC)', category: 'ondc' },
    { key: 'noOfJusPayQR', label: 'Namma Yatri QR (ONDC)', category: 'ondc' },
    { key: 'noOfUberQR', label: 'Uber QR (ONDC)', category: 'ondc' },
    { key: 'noOfMilesKilometer', label: 'Miles & Km (ONDC)', category: 'ondc' },
    { key: 'noOfUTPQR', label: 'UTP QR', category: 'qr' },
    { key: 'noOfTVM', label: 'TVM Counter', category: 'other' },
  ];

  const overnightFactor =
    isOvernightReset && dateIndex === 0
      ? showMascotBanner
        ? Math.max(0, Math.min(1, midnightAnimFactor))
        : (isOvernightResetWindow() ? 0 : 1)
      : 1;

  const displayTicketData = useMemo(() => {
    if (overnightFactor === 1) return ticketData;
    const baseTotal = ticketData?.totalTickets || 0;
    if (baseTotal > 0) {
      const scaled = {};
      Object.entries(ticketData || {}).forEach(([k, v]) => {
        scaled[k] = typeof v === 'number' ? Math.round(v * overnightFactor) : v;
      });
      return scaled;
    }
    const prev = Math.round((previousTotalForAnim || 281984) * overnightFactor);
    return {
      ...(ticketData || {}),
      totalTickets: prev,
      noOfNCMCcard: Math.round(prev * 0.55),
      noOfTotal_QR: Math.round(prev * 0.42),
      noOfONDCQR: Math.round(prev * 0.12)
    };
  }, [overnightFactor, ticketData, previousTotalForAnim]);

  const displayHourlyData = useMemo(() => {
    if (overnightFactor === 1 || !hourlyData?.series) return hourlyData;
    return {
      ...hourlyData,
      series: hourlyData.series.map(s => ({
        ...s,
        data: (s.data || []).map(v => Math.round((Number(v) || 0) * overnightFactor))
      }))
    };
  }, [overnightFactor, hourlyData]);

  const displayStationData = useMemo(() => {
    if (overnightFactor === 1 || !Array.isArray(stationData)) return stationData;
    return stationData.map(line => ({
      ...line,
      series: (line.series || []).map(s => ({
        ...s,
        data: (s.data || []).map(v => Math.round((Number(v) || 0) * overnightFactor))
      }))
    }));
  }, [overnightFactor, stationData]);

  const totalTicketsCount = displayTicketData?.totalTickets || 0;

  const filteredTickets = useMemo(() => {
    return ALL_TICKET_CONFIG.filter(item => {
      if (activeCategoryFilter !== 'all' && item.category !== activeCategoryFilter) {
        return false;
      }
      if (ticketSearch) {
        return item.label.toLowerCase().includes(ticketSearch.toLowerCase());
      }
      return true;
    });
  }, [activeCategoryFilter, ticketSearch]);

  const hourlyChartConfig = useMemo(() => {
    if (!displayHourlyData || !displayHourlyData.categories) {
      return { labels: [], data: [], peakHour: null, maxCount: 0 };
    }

    const labels = displayHourlyData.categories.map(c => {
      if (typeof c === 'string' && c.length >= 16) {
        return formatHourLabel(c);
      }
      return formatHourLabel(c);
    });

    const totalSeries =
      (displayHourlyData.series && displayHourlyData.series.find(s => s.name === 'Total')) ||
      displayHourlyData.series?.[0];
    const data = totalSeries ? totalSeries.data : [];

    let maxVal = 0;
    let maxIdx = 0;
    data.forEach((val, i) => {
      if (val > maxVal) {
        maxVal = val;
        maxIdx = i;
      }
    });

    return {
      labels,
      data,
      peakHour: labels[maxIdx] || null,
      maxCount: maxVal
    };
  }, [displayHourlyData]);

  const currentStationLine = useMemo(() => {
    if (!displayStationData || !Array.isArray(displayStationData)) return null;
    return displayStationData.find(
      s => s.line === activeLine || s.line === String(parseInt(activeLine, 10))
    );
  }, [displayStationData, activeLine]);

  // Corridor-level comparison across Blue, Green, and Yellow lines (total entries till now)
  const corridorComparison = useMemo(() => {
    if (!displayStationData || !Array.isArray(displayStationData)) {
      return { grandTotal: 0, lines: [] };
    }

    const specs = [
      { id: '01', name: 'Blue Line (Line 01)', shortName: 'Blue Line', bgClass: 'bg-blue-50/70', borderClass: 'border-blue-200', textClass: 'text-blue-700', barClass: 'bg-blue-600', dotClass: 'bg-blue-600' },
      { id: '02', name: 'Green Line (Line 02)', shortName: 'Green Line', bgClass: 'bg-emerald-50/70', borderClass: 'border-emerald-200', textClass: 'text-emerald-700', barClass: 'bg-emerald-600', dotClass: 'bg-emerald-600' },
      { id: '04', name: 'Yellow Line (Corridor 04)', shortName: 'Yellow Line', bgClass: 'bg-amber-50/70', borderClass: 'border-amber-200', textClass: 'text-amber-700', barClass: 'bg-amber-500', dotClass: 'bg-amber-500' }
    ];

    let grandTotal = 0;
    const rawLines = specs.map(spec => {
      const lineObj = displayStationData.find(s => s.line === spec.id || s.line === String(parseInt(spec.id, 10)));
      const cats = lineObj?.categories || [];
      const seriesData = (lineObj?.series?.find(s => s.name === 'Total') || lineObj?.series?.[0])?.data || [];
      let total = 0;
      let topStation = { name: '—', count: 0 };

      cats.forEach((name, idx) => {
        const val = Number(seriesData[idx] || 0);
        total += val;
        if (val > topStation.count) {
          topStation = { name, count: val };
        }
      });

      grandTotal += total;
      return {
        ...spec,
        total,
        stationCount: cats.length,
        avgPerStation: cats.length > 0 ? Math.round(total / cats.length) : 0,
        topStation
      };
    });

    return {
      grandTotal,
      lines: rawLines.map(l => ({
        ...l,
        sharePct: grandTotal > 0 ? +((l.total / grandTotal) * 100).toFixed(1) : 0
      }))
    };
  }, [displayStationData]);

  const filteredStationItems = useMemo(() => {
    if (!currentStationLine) return { labels: [], data: [], top5: [] };
    const labels = currentStationLine.categories || [];
    const totalSeries =
      (currentStationLine.series && currentStationLine.series.find(s => s.name === 'Total')) ||
      currentStationLine.series?.[0];
    const data = totalSeries ? totalSeries.data : [];

    const combined = labels.map((name, i) => ({
      name,
      count: data[i] || 0
    }));

    const top5 = [...combined].sort((a, b) => b.count - a.count).slice(0, 5);

    const filtered = combined.filter(item => {
      if (!stationSearch) return true;
      return item.name.toLowerCase().includes(stationSearch.toLowerCase());
    });

    return {
      labels: filtered.map(f => f.name),
      data: filtered.map(f => f.count),
      top5
    };
  }, [currentStationLine, stationSearch]);

  return (
    <div className="space-y-3 sm:space-y-5 text-neutral-900">
      {/* Inline Overnight Standby Banner */}
      {showMascotBanner && (
        <MidnightMascotBanner
          isActive={showMascotBanner}
          skipOverlay={skipOvernightOverlay}
          onAnimationShown={onOvernightAnimationShown}
          previousTotal={ticketData?.totalTickets > 0 ? ticketData.totalTickets : previousTotalForAnim}
          onProgressFactor={handleMascotProgress}
          onSwitchToYesterday={onSwitchToYesterday}
          onDismiss={() => setDismissMidnightBanner(true)}
        />
      )}

      {/* Dismissible PWA Install Banner */}
      {canInstallApp && !dismissInstallBanner && (
        <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white border border-blue-200/80 shadow-[0_4px_16px_rgba(37,99,235,0.08)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 truncate">Install Chennai Metro Info</div>
              <div className="text-[11px] text-slate-500 truncate">Add to home screen for instant access</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={onInstallApp}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              Install
            </button>
            <button
              type="button"
              onClick={() => setDismissInstallBanner(true)}
              aria-label="Dismiss install banner"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* =================================================================
          MOBILE COMMAND CENTER HERO CARD (Number-focused Metro Easy UI)
         ================================================================= */}
      <section className="md:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-5 text-white shadow-[0_14px_34px_rgba(14,52,112,0.28)]">
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-400/15 blur-2xl" />
        <div className="pointer-events-none absolute -left-10 -bottom-14 h-40 w-40 rounded-full bg-emerald-400/10 blur-2xl" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {dateIndex === 0 ? 'Total Riders Today' : '24h Total Riders'}
          </span>

          {/* Dominant Centered Hero Ridership Number */}
          <div className="mt-3 w-full">
            <div className="text-[clamp(3.65rem,16vw,4.75rem)] font-black leading-none tracking-[-0.03em] text-white tabular-nums drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)]">
              {totalTicketsCount.toLocaleString('en-IN')}
            </div>
            <p className="mt-2 text-xs font-medium text-blue-100/85">
              {dateIndex === 0 ? 'Passengers across Chennai Metro today' : 'Total passengers recorded yesterday'}
            </p>
          </div>

          {/* Primary Mobile Quick Action Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab?.('parking')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-950/25 transition-all"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Live Parking</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab?.('map')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 active:scale-95 text-slate-900 text-xs font-bold shadow-md shadow-blue-950/20 transition-all"
            >
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Metro Map</span>
            </button>
          </div>
        </div>
      </section>

      {/* Operational Header Strip (Desktop & Tablet) */}
      <div className="hidden md:flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-neutral-200">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-neutral-950 tracking-tight">
            {dateIndex === 0 ? "Today's Passenger Traffic" : "Yesterday's Passenger Traffic"}
          </h2>
        </div>

        <div
          title="Live data is missing — showing offline fallback sample data."
          className="group relative inline-flex items-center gap-2 self-start sm:self-auto px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 cursor-help"
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              dateIndex === 0 ? 'bg-amber-500' : 'bg-neutral-400'
            }`}
          />
          <span>
            {dateIndex === 0 ? 'Fallback Mode' : 'Historical Archive'}
          </span>
          <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-0 top-full mt-1.5 z-40 w-52 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-md">
            Live data is missing
          </div>
        </div>
      </div>

      {/* Core KPI Row (Responsive Grid - Hero card hidden on mobile since Command Center hero covers it) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <MetricCard
          title="Total Passengers"
          value={displayTicketData?.totalTickets || 0}
          subtext="All ticketing channels & gates combined"
          icon={Users}
          variant="hero"
          badge={showMascotBanner && midnightAnimFactor === 0 ? 'Standby' : dateIndex === 0 ? 'Fallback' : '24h Total'}
          className="hidden md:flex"
        />
        <MetricCard
          title="Singara Chennai Card"
          value={displayTicketData?.noOfNCMCcard || 0}
          subtext="National Common Mobility Card (NCMC)"
          icon={CreditCard}
          variant="emerald"
          progress={
            totalTicketsCount > 0
              ? ((displayTicketData?.noOfNCMCcard || 0) / totalTicketsCount) * 100
              : 0
          }
        />
        <MetricCard
          title="Total QR Tickets"
          value={displayTicketData?.noOfTotal_QR || 0}
          subtext={`Paper, Mobile & ${(displayTicketData?.noOfONDCQR || 0).toLocaleString('en-IN')} ONDC`}
          icon={QrCode}
          variant="purple"
          progress={
            totalTicketsCount > 0
              ? ((displayTicketData?.noOfTotal_QR || 0) / totalTicketsCount) * 100
              : 0
          }
        />
        <MetricCard
          title="ONDC Mobility Rides"
          value={displayTicketData?.noOfONDCQR || 0}
          subtext="Rapido, Uber, RedBus & Namma Yatri"
          icon={Smartphone}
          variant="orange"
          className="col-span-2 lg:col-span-1"
          progress={
            totalTicketsCount > 0
              ? ((displayTicketData?.noOfONDCQR || 0) / totalTicketsCount) * 100
              : 0
          }
        />
      </div>

      {/* Line-by-Line Corridor Entry Comparison */}
      {corridorComparison.grandTotal > 0 && (
        <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
                {dateIndex === 0 ? "Corridor & Line Comparison (Entries Till Now)" : "Corridor & Line Comparison (24h Total)"}
              </h3>
            </div>
          </div>

          {/* Stacked proportional corridor bar */}
          <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden flex gap-0.5">
            {corridorComparison.lines.map(l => (
              <div
                key={l.id}
                className={`${l.barClass} h-full transition-all duration-500`}
                style={{ width: `${Math.max(1.5, l.sharePct)}%` }}
                title={`${l.name}: ${l.total.toLocaleString('en-IN')} entries (${l.sharePct}%)`}
              />
            ))}
          </div>

          {/* 3 Line Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {corridorComparison.lines.map(l => {
              const isSelected = activeLine === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveLine(l.id)}
                  className={`text-left rounded-xl p-3.5 sm:p-4 border transition-all ${
                    isSelected
                      ? `${l.bgClass} ${l.borderClass} ring-1 ring-inset ring-black/5 shadow-2xs`
                      : 'bg-neutral-50/70 border-neutral-200 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${l.dotClass}`} />
                      <span className="text-xs sm:text-sm font-bold text-neutral-950 truncate">
                        {l.name}
                      </span>
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border ${l.borderClass} ${l.textClass} tabular-nums`}>
                      {l.sharePct}%
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-2 tabular-nums">
                    <div>
                      <span className="text-xl sm:text-2xl font-bold text-neutral-950">
                        {l.total.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[11px] text-neutral-500 ml-1">entries</span>
                    </div>
                    <span className="text-[11px] text-neutral-500">
                      {l.stationCount} stns · avg {l.avgPerStation.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="mt-2.5 w-full h-1.5 bg-white/90 rounded-full overflow-hidden border border-neutral-200/70">
                    <div
                      className={`h-full rounded-full ${l.barClass}`}
                      style={{ width: `${Math.min(100, Math.max(2, l.sharePct))}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-600">
                    <span className="truncate">
                      Busiest: <strong className="text-neutral-900">{l.topStation.name}</strong>
                    </span>
                    <span className="font-mono text-neutral-500 ml-2 flex-shrink-0">
                      {l.topStation.count.toLocaleString('en-IN')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Hourly Commuter Flow Section */}
      <section className="bg-white rounded-xl border border-neutral-200 p-3.5 sm:p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-3.5 sm:mb-5">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
              Hourly Commuter Flow
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs">
            {hourlyChartConfig.peakHour && (
              <div className="flex items-center gap-1.5 text-neutral-700 bg-neutral-50 border border-neutral-200 px-2 py-1 rounded-md text-[11px]">
                <span className="text-neutral-500">Peak hour:</span>
                <span className="font-semibold tabular-nums text-neutral-950">
                  {hourlyChartConfig.peakHour}
                </span>
                <span className="text-neutral-400">·</span>
                <span className="font-medium tabular-nums text-neutral-700">
                  {hourlyChartConfig.maxCount.toLocaleString('en-IN')} pax
                </span>
              </div>
            )}

            <div className="flex items-center gap-2.5 text-neutral-500 text-[11px]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-blue-600" />
                Inflow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-neutral-900" />
                Trend
              </span>
            </div>
          </div>
        </div>

        {/* Chart with mobile scroll hint */}
        <div className="overflow-x-auto custom-scrollbar pb-1 -mx-3.5 sm:mx-0 px-3.5 sm:px-0">
          <div className="min-w-[580px] sm:min-w-[640px] h-[220px] sm:h-[280px]">
            {hourlyChartConfig.labels.length > 0 ? (
              <Bar
                data={{
                  labels: hourlyChartConfig.labels,
                  datasets: [
                    {
                      type: 'line',
                      label: 'Trend',
                      data: hourlyChartConfig.data,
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
                      label: 'Passengers',
                      data: hourlyChartConfig.data,
                      backgroundColor: 'rgba(37, 99, 235, 0.8)',
                      hoverBackgroundColor: '#1d4ed8',
                      borderRadius: 2,
                      maxBarThickness: 24,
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
                      displayColors: false,
                      callbacks: {
                        label: ctx =>
                          ctx.dataset.type === 'bar'
                            ? `${ctx.parsed.y.toLocaleString('en-IN')} passengers`
                            : ''
                      }
                    }
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      border: { color: '#e5e5e5' },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373'
                      }
                    },
                    y: {
                      grid: { color: '#f5f5f5' },
                      border: { display: false },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373',
                        callback: val => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)
                      }
                    }
                  }
                }}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-neutral-400">
                {isLoading ? 'Loading hourly data...' : 'No hourly data available'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Ticketing & Payment Modes Matrix (19 Types) */}
      <section className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-2xs">
        <div className="p-3.5 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-neutral-200">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
              Ticketing & Payment Channels
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            {/* Category filter: 4 items on mobile */}
            <div className="grid grid-cols-4 sm:inline-flex bg-neutral-100 p-0.5 rounded-lg border border-neutral-200/80 text-[11px] sm:text-xs">
              {[
                { id: 'all', label: 'All (19)' },
                { id: 'cards', label: 'Cards' },
                { id: 'qr', label: 'QR' },
                { id: 'ondc', label: 'ONDC' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setActiveCategoryFilter(f.id)}
                  className={`px-2 py-1 rounded-md font-medium transition-colors text-center ${
                    activeCategoryFilter === f.id
                      ? 'bg-white text-neutral-950 shadow-2xs font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-48">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Filter channel..."
                value={ticketSearch}
                onChange={e => setTicketSearch(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-md border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-hidden focus:border-neutral-400 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* 19-Channel Grid: 2 columns on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 divide-x divide-y divide-neutral-200 -mt-px -ml-px">
          {filteredTickets.map(item => {
            const count = displayTicketData?.[item.key] || 0;
            const pct = totalTicketsCount > 0 ? (count / totalTicketsCount) * 100 : 0;

            return (
              <div
                key={item.key}
                className="p-3 sm:p-4 bg-white hover:bg-neutral-50/70 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div
                    className="text-[11px] sm:text-xs font-medium text-neutral-600 truncate"
                    title={item.label}
                  >
                    {item.label}
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-bold text-neutral-950 tabular-nums tracking-tight">
                    {count.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="mt-2.5">
                  <div className="flex items-center justify-between text-[10.5px] text-neutral-500 mb-1">
                    <span>Share</span>
                    <span className="font-semibold text-neutral-800 tabular-nums">
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-neutral-800 rounded-full"
                      style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Station-Wise Distribution Section */}
      <section className="bg-white rounded-xl border border-neutral-200 p-3.5 sm:p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5 sm:mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
                Station-Wise Passenger Distribution
              </h3>
              <span className="text-[11px] sm:text-xs text-neutral-500">
                · {filteredStationItems.labels.length} stations
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
            {/* Line selector: 3 equal touch columns on mobile */}
            <div className="grid grid-cols-3 sm:inline-flex bg-neutral-100 p-0.5 rounded-lg border border-neutral-200/80 text-[11px] sm:text-xs w-full sm:w-auto">
              {LINES.map(line => (
                <button
                  key={line.id}
                  onClick={() => setActiveLine(line.id)}
                  className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md font-medium transition-colors text-center ${
                    activeLine === line.id
                      ? 'bg-white text-neutral-950 shadow-2xs font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${line.dotClass}`} />
                  <span className="hidden sm:inline">{line.label}</span>
                  <span className="sm:hidden font-semibold">{line.shortLabel}</span>
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-44">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="Find station..."
                value={stationSearch}
                onChange={e => setStationSearch(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-md border border-neutral-200 bg-white placeholder:text-neutral-400 focus:outline-hidden focus:border-neutral-400 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Top 5 Busiest Hubs Bar (Responsive chips) */}
        {filteredStationItems.top5.length > 0 && !stationSearch && (
          <div className="mb-4 flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-2 bg-neutral-50 rounded-lg border border-neutral-200/80 text-[11px] sm:text-xs">
            <span className="font-semibold text-neutral-500 mr-1">Top hubs:</span>
            {filteredStationItems.top5.map((s, idx) => (
              <span key={s.name} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-neutral-200 text-neutral-800 shadow-2xs">
                <span className="font-bold text-neutral-400 text-[10px]">#{idx + 1}</span>
                <span className="font-medium truncate max-w-[110px] sm:max-w-none">{s.name}</span>
                <span className="text-neutral-500 font-mono">({s.count.toLocaleString('en-IN')})</span>
              </span>
            ))}
          </div>
        )}

        {/* Station Bar Chart */}
        <div className="overflow-x-auto custom-scrollbar pb-1 -mx-3.5 sm:mx-0 px-3.5 sm:px-0">
          <div className="min-w-[650px] sm:min-w-[700px] h-[260px] sm:h-[320px]">
            {filteredStationItems.labels.length > 0 ? (
              <Bar
                data={{
                  labels: filteredStationItems.labels,
                  datasets: [
                    {
                      label: 'Passengers',
                      data: filteredStationItems.data,
                      backgroundColor: LINE_COLORS[activeLine]?.bar || '#2563eb',
                      hoverBackgroundColor: LINE_COLORS[activeLine]?.hover || '#1d4ed8',
                      borderRadius: 2,
                      maxBarThickness: 24
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: '#171717',
                      titleFont: { family: CHART_FONT, size: 12, weight: '600' },
                      bodyFont: { family: CHART_FONT, size: 12 },
                      padding: 10,
                      cornerRadius: 6,
                      displayColors: false,
                      callbacks: {
                        label: ctx => `${ctx.parsed.y.toLocaleString('en-IN')} passengers`
                      }
                    }
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      border: { color: '#e5e5e5' },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373',
                        maxRotation: 55,
                        minRotation: 35
                      }
                    },
                    y: {
                      grid: { color: '#f5f5f5' },
                      border: { display: false },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373',
                        callback: val => (val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val)
                      }
                    }
                  }
                }}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-neutral-400">
                No matching stations found
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Fare Lookup */}
      <section className="w-full">
        <div className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs flex flex-col justify-between gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
              Quick Fare &amp; Time Lookup
            </h3>
            <button
              type="button"
              onClick={() => {
                setFareFromId(fareToId);
                setFareToId(fareFromId);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200/70 text-[11px] font-semibold text-slate-700 transition-colors"
            >
              <ArrowLeftRight className="w-3 h-3" />
              <span>Swap</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                From
              </label>
              <select
                value={fareFromId}
                onChange={e => setFareFromId(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 font-medium text-slate-900 focus:outline-hidden focus:border-blue-500"
              >
                {fareStations.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10.5px] font-semibold text-slate-500 uppercase tracking-wider mb-1">
                To
              </label>
              <select
                value={fareToId}
                onChange={e => setFareToId(e.target.value)}
                className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 font-medium text-slate-900 focus:outline-hidden focus:border-blue-500"
              >
                {fareStations.map(st => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {quickFareEstimate ? (
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 tabular-nums text-center">
              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/70 p-2">
                <div className="text-[10px] font-semibold text-emerald-700 uppercase">Est. Fare</div>
                <div className="text-base font-extrabold text-slate-950">₹{quickFareEstimate.fare}</div>
              </div>
              <div className="rounded-xl bg-blue-50/70 border border-blue-200/70 p-2">
                <div className="text-[10px] font-semibold text-blue-700 uppercase">Duration</div>
                <div className="text-base font-extrabold text-slate-950">~{quickFareEstimate.estMins}m</div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2">
                <div className="text-[10px] font-semibold text-slate-500 uppercase">Distance</div>
                <div className="text-base font-extrabold text-slate-950">{quickFareEstimate.km.toFixed(1)} km</div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 text-center py-2">
              Select two different stations to estimate fare &amp; travel time.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
