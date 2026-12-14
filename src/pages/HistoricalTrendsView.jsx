import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Calendar,
  TrendingUp,
  BarChart3,
  Database,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  Users,
  CreditCard,
  QrCode,
  Smartphone,
  Car,
  ChevronRight
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import MetricCard from '../components/MetricCard';
import { fetchSnapshotByDate, fetchHistoricalDateRange } from '../services/api';
import '../chartConfig';

const CHART_FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

function formatReadableDate(dateStr) {
  if (!dateStr) return { primary: '—', weekday: '' };
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return { primary: dateStr, weekday: '' };
  return {
    primary: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    short: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    weekday: d.toLocaleDateString('en-IN', { weekday: 'short' })
  };
}

export default function HistoricalTrendsView({
  historyData,
  onSelectDate,
  isLoading
}) {
  const [timeRange, setTimeRange] = useState('7d'); // '7d', '14d', '30d', 'custom'
  const [specificDate, setSpecificDate] = useState('');
  const [snapshotFilter, setSnapshotFilter] = useState('all'); // 'all' | 'recorded'
  const [inspectModal, setInspectModal] = useState(null); // { date, summaryRow, fullData, loading }
  const mobileDateRef = useRef(null);
  const desktopDateRef = useRef(null);

  // Compute today's max date string for the native date picker
  const todayDateStr = useMemo(() => {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  }, []);

  const defaultFromStr = useMemo(() => {
    const d = new Date(`${todayDateStr}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 6);
    return d.toISOString().slice(0, 10);
  }, [todayDateStr]);

  const [customFrom, setCustomFrom] = useState(defaultFromStr);
  const [customTo, setCustomTo] = useState(todayDateStr);
  const [customRangeData, setCustomRangeData] = useState([]);
  const [isCustomLoading, setIsCustomLoading] = useState(false);

  // Fetch custom date range from Supabase whenever Custom mode & dates change
  useEffect(() => {
    if (timeRange !== 'custom' || !customFrom || !customTo) return;
    let cancelled = false;
    setIsCustomLoading(true);
    fetchHistoricalDateRange(customFrom, customTo)
      .then(rows => {
        if (!cancelled) {
          setCustomRangeData(rows || []);
          setIsCustomLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setIsCustomLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [timeRange, customFrom, customTo]);

  // Close inspect popup on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setInspectModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Open rich Inspect Popup Modal for any date (fetches full JSON details from Supabase)
  const handleOpenInspectPopup = async (dateStr, summaryRow = null) => {
    if (!dateStr) return;
    setInspectModal({
      date: dateStr,
      summaryRow,
      fullData: null,
      loading: true
    });

    const full = await fetchSnapshotByDate(dateStr);
    setInspectModal(prev =>
      prev && prev.date === dateStr
        ? { ...prev, fullData: full, loading: false }
        : prev
    );
  };

  // Slice incoming dataset to match selected timeRange (or return Custom range)
  const displayedRange = useMemo(() => {
    if (timeRange === 'custom') return customRangeData;
    if (!historyData || !historyData.length) return [];
    const count = timeRange === '7d' ? 7 : timeRange === '14d' ? 14 : 30;
    return historyData.slice(-count);
  }, [historyData, timeRange, customRangeData]);

  // Separate available vs unavailable days
  const availableDays = useMemo(() => {
    return displayedRange.filter(d => d.isAvailable);
  }, [displayedRange]);

  // Computed metrics from available days only (Zero fake numbers)
  const metrics = useMemo(() => {
    if (!availableDays || !availableDays.length) {
      return {
        avgDaily: 0,
        peakDay: { date: '—', count: 0, label: '—' },
        lowestDay: { date: '—', count: 0, label: '—' },
        growth: '—',
        growthDirection: 'neutral'
      };
    }

    const counts = availableDays.map(d => d.total_tickets || d.totalTickets || 0);
    const sum = counts.reduce((a, b) => a + b, 0);
    const avg = Math.round(sum / counts.length);

    let maxVal = counts[0];
    let maxIdx = 0;
    let minVal = counts[0];
    let minIdx = 0;

    counts.forEach((v, i) => {
      if (v > maxVal) { maxVal = v; maxIdx = i; }
      if (v < minVal) { minVal = v; minIdx = i; }
    });

    let growth = '—';
    let growthDirection = 'neutral';
    if (counts.length >= 2) {
      const prev = counts[counts.length - 2] || 1;
      const latest = counts[counts.length - 1] || 1;
      const diff = (((latest - prev) / prev) * 100).toFixed(1);
      growth = `${Number(diff) >= 0 ? '+' : ''}${diff}%`;
      growthDirection = Number(diff) >= 0 ? 'up' : 'down';
    }

    return {
      avgDaily: avg,
      peakDay: {
        date: availableDays[maxIdx]?.date || '—',
        count: maxVal,
        label: availableDays[maxIdx]?.label || ''
      },
      lowestDay: {
        date: availableDays[minIdx]?.date || '—',
        count: minVal,
        label: availableDays[minIdx]?.label || ''
      },
      growth,
      growthDirection
    };
  }, [availableDays]);

  // Timeline chart configuration across all days (Available + Not Available)
  const allDaysChartData = useMemo(() => {
    if (!displayedRange || !displayedRange.length) {
      return { labels: [], totals: [], cards: [], qr: [], ondc: [], availability: [] };
    }

    const labels = displayedRange.map(d => {
      if (!d.date) return '';
      const parts = d.date.split('-');
      const formatted = parts.length === 3 ? `${parts[2]}/${parts[1]}` : d.date;
      if (d.daysAgo === 0) return `${formatted} (Today)`;
      if (d.daysAgo === 1) return `${formatted} (Y'day)`;
      if (d.daysAgo === 2) return `${formatted} (Day -2)`;
      return formatted;
    });

    const totals = displayedRange.map(d => d.isAvailable ? (d.total_tickets || d.totalTickets || 0) : null);
    const cards = displayedRange.map(d => d.isAvailable ? (d.ncmc_cards || d.noOfNCMCcard || 0) : 0);
    const qr = displayedRange.map(d => d.isAvailable ? (d.total_qr || d.noOfTotal_QR || 0) : 0);
    const ondc = displayedRange.map(d => d.isAvailable ? (d.ondc_rides || d.noOfONDCQR || 0) : 0);
    const availability = displayedRange.map(d => d.isAvailable);

    return { labels, totals, cards, qr, ondc, availability };
  }, [displayedRange]);

  const filteredSnapshots = useMemo(() => {
    return displayedRange
      .slice()
      .reverse()
      .filter(r => (snapshotFilter === 'recorded' ? r.isAvailable : true));
  }, [displayedRange, snapshotFilter]);

  const peakTotalInView = useMemo(() => {
    return Math.max(
      1,
      ...availableDays.map(d => d.total_tickets || d.totalTickets || 0)
    );
  }, [availableDays]);

  return (
    <div className="space-y-4 sm:space-y-8 text-neutral-900">
      {/* Mobile Archive Hero Card */}
      <section className="md:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-5 text-white shadow-[0_14px_34px_rgba(14,52,112,0.26)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/15 blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Daily Average
            </span>
            <span className="text-[11px] font-semibold text-blue-100/90 tabular-nums">
              {availableDays.length} of {displayedRange.length} days
            </span>
          </div>

          <div className="mt-3">
            <div className="text-[42px] font-extrabold leading-none tracking-tight text-white tabular-nums">
              {metrics.avgDaily.toLocaleString('en-IN')}
            </div>
            <p className="mt-1.5 text-xs font-medium text-blue-100/80">
              Average riders per recorded day
            </p>
          </div>

          <div className="mt-4 grid grid-cols-4 bg-white/10 p-1 rounded-xl border border-white/15 text-xs font-semibold">
            {[
              { id: '7d', label: '7 Days' },
              { id: '14d', label: '14 Days' },
              { id: '30d', label: '30 Days' },
              { id: 'custom', label: 'Custom' }
            ].map(r => (
              <button
                key={r.id}
                onClick={() => setTimeRange(r.id)}
                className={`py-2 rounded-lg transition-all ${
                  timeRange === r.id
                    ? 'bg-emerald-500 text-white shadow-sm font-bold'
                    : 'text-blue-100 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {timeRange === 'custom' && (
            <div className="mt-3 pt-3 border-t border-white/15 grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block text-[10px] font-semibold text-blue-100/80 uppercase mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={customFrom}
                  min="2026-01-01"
                  max={customTo || todayDateStr}
                  onChange={e => setCustomFrom(e.target.value)}
                  className="w-full rounded-xl bg-white text-slate-900 font-semibold px-2.5 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] font-semibold text-blue-100/80 uppercase mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={customTo}
                  min={customFrom || '2026-01-01'}
                  max={todayDateStr}
                  onChange={e => setCustomTo(e.target.value)}
                  className="w-full rounded-xl bg-white text-slate-900 font-semibold px-2.5 py-2 text-xs"
                />
              </div>
            </div>
          )}

          {/* Custom Date Selection Bar */}
          <div className="mt-3 pt-3 border-t border-white/15 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-blue-100/80">Inspect any date</span>
              <div className="flex items-center gap-1.5">
                {availableDays.slice(-2).reverse().map(d => (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => handleOpenInspectPopup(d.date, d)}
                    className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[10.5px] font-semibold transition-colors"
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div
                onClick={() => mobileDateRef.current?.showPicker?.() || mobileDateRef.current?.focus()}
                className="relative flex-1 flex items-center justify-between gap-2 bg-white rounded-xl px-3.5 py-2.5 text-slate-900 cursor-pointer shadow-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Calendar className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className={`text-xs font-semibold truncate ${specificDate ? 'text-slate-900 tabular-nums' : 'text-slate-500'}`}>
                    {specificDate
                      ? new Date(`${specificDate}T00:00:00`).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric'
                        })
                      : 'Choose calendar date...'}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md flex-shrink-0">
                  Change
                </span>
                <input
                  ref={mobileDateRef}
                  type="date"
                  max={todayDateStr}
                  min="2026-01-01"
                  value={specificDate}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSpecificDate(val);
                    if (val) handleOpenInspectPopup(val);
                  }}
                  aria-label="Select specific date to inspect"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              {specificDate && (
                <button
                  type="button"
                  onClick={() => handleOpenInspectPopup(specificDate)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white text-xs font-bold shadow-sm transition-all flex-shrink-0"
                >
                  Inspect
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Banner Strip (Desktop & Tablet) */}
      <div className="hidden md:flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0 border border-blue-100">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-neutral-950 tracking-tight">
                Multi-Day Historical Transit Intelligence
              </h2>
              <span className="inline-flex px-2 py-0.5 rounded text-[10.5px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Daily Archive Active
              </span>
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">
              Continuous multi-day storage saving daily snapshots from now. Days prior to collection are marked as Not Available.
            </p>
          </div>
        </div>

        {/* Time Window Switcher & Specific Date Selector */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 self-stretch sm:self-auto">
          <div className="inline-flex bg-neutral-100 p-0.5 rounded-lg border border-neutral-200 text-xs font-semibold justify-center">
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                timeRange === '7d' ? 'bg-white text-neutral-950 shadow-xs font-bold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Past 7 Days
            </button>
            <button
              onClick={() => setTimeRange('14d')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                timeRange === '14d' ? 'bg-white text-neutral-950 shadow-xs font-bold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              14 Days
            </button>
            <button
              onClick={() => setTimeRange('30d')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                timeRange === '30d' ? 'bg-white text-neutral-950 shadow-xs font-bold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              30 Days
            </button>
            <button
              onClick={() => setTimeRange('custom')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                timeRange === 'custom' ? 'bg-blue-600 text-white shadow-xs font-bold' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Custom
            </button>
          </div>

          <div
            onClick={() => desktopDateRef.current?.showPicker?.() || desktopDateRef.current?.focus()}
            className="relative flex items-center gap-2 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl px-3 py-1.5 cursor-pointer transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-700 tabular-nums">
              {specificDate
                ? new Date(`${specificDate}T00:00:00`).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })
                : 'Inspect Date'}
            </span>
            <input
              ref={desktopDateRef}
              type="date"
              max={todayDateStr}
              min="2026-01-01"
              value={specificDate}
              onChange={(e) => {
                const val = e.target.value;
                setSpecificDate(val);
                if (val) handleOpenInspectPopup(val);
              }}
              aria-label="Select specific date to inspect"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          {specificDate && (
            <button
              type="button"
              onClick={() => handleOpenInspectPopup(specificDate)}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
            >
              Inspect
            </button>
          )}
        </div>
      </div>

      {/* Desktop Custom From–To Date Range Bar */}
      {timeRange === 'custom' && (
        <div className="hidden md:flex flex-wrap items-center justify-between gap-3 bg-blue-50/70 border border-blue-200/80 rounded-xl px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-blue-900 uppercase tracking-wider text-[11px]">
              Custom Date Range
            </span>
            <label className="inline-flex items-center gap-2 font-medium text-slate-700">
              <span>From</span>
              <input
                type="date"
                value={customFrom}
                min="2026-01-01"
                max={customTo || todayDateStr}
                onChange={e => setCustomFrom(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900"
              />
            </label>
            <label className="inline-flex items-center gap-2 font-medium text-slate-700">
              <span>To</span>
              <input
                type="date"
                value={customTo}
                min={customFrom || '2026-01-01'}
                max={todayDateStr}
                onChange={e => setCustomTo(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-900"
              />
            </label>
          </div>

          <div className="flex items-center gap-2">
            {isCustomLoading && (
              <span className="text-[11px] font-semibold text-blue-700 animate-pulse">
                Loading range...
              </span>
            )}
            <button
              type="button"
              onClick={() => setCustomTo(todayDateStr)}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-[11px] font-semibold text-slate-700"
            >
              Reset To Today
            </button>
          </div>
        </div>
      )}

      {/* KPI Cards Row (Based on verified real data) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <MetricCard
          title="Daily Average Volume"
          value={metrics.avgDaily}
          subtext={`Calculated across ${availableDays.length} verified recorded ${availableDays.length === 1 ? 'day' : 'days'}`}
          icon={TrendingUp}
          variant="hero"
          badge="Verified Baseline"
          className="hidden md:flex"
        />
        <MetricCard
          title="Peak Volume Day"
          value={metrics.peakDay.count}
          subtext={metrics.peakDay.date !== '—' ? `${metrics.peakDay.label} · ${metrics.peakDay.date}` : 'Awaiting daily snapshots'}
          icon={BarChart3}
          variant="blue"
        />
        <MetricCard
          title="Day-over-Day Trajectory"
          value={metrics.growth}
          subtext={availableDays.length >= 2 ? 'Net variance between available daily snapshots' : 'Requires 2+ recorded snapshots'}
          icon={metrics.growthDirection === 'down' ? ArrowDownRight : ArrowUpRight}
          variant="emerald"
        />
        <MetricCard
          title="Archive Coverage"
          value={`${availableDays.length} of ${displayedRange.length}`}
          subtext={`${displayedRange.length - availableDays.length} prior days without recorded data`}
          icon={Clock}
          variant="purple"
          className="col-span-2 lg:col-span-1"
        />
      </div>

      {/* ========================================================================= */}
      {/* GRAPH 1: ALL-DAYS VOLUME & CHANNEL TIMELINE COMPARISON                    */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-neutral-950 tracking-tight">
                All-Days Ridership & Modality Timeline
              </h3>
              <span className="text-xs text-neutral-500">
                · {displayedRange.length} calendar days
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-600">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="font-medium text-neutral-900">Total Pax (Line)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-teal-600" />
              <span>Singara Chennai</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-purple-600" />
              <span>Total QR</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-amber-600" />
              <span>ONDC Mobility</span>
            </div>
          </div>
        </div>

        {/* Chart Canvas */}
        <div className="overflow-x-auto custom-scrollbar pb-2">
          <div className="min-w-[620px] h-[320px] sm:h-[360px]">
            {allDaysChartData.labels.length > 0 ? (
              <Bar
                data={{
                  labels: allDaysChartData.labels,
                  datasets: [
                    {
                      type: 'line',
                      label: 'Total Passengers',
                      data: allDaysChartData.totals,
                      borderColor: '#2563eb',
                      backgroundColor: 'rgba(37, 99, 235, 0.08)',
                      borderWidth: 2.5,
                      pointBackgroundColor: '#2563eb',
                      pointRadius: 4,
                      pointHoverRadius: 6,
                      spanGaps: false,
                      tension: 0.3,
                      order: 1
                    },
                    {
                      type: 'bar',
                      label: 'Singara Chennai (NCMC)',
                      data: allDaysChartData.cards,
                      backgroundColor: 'rgba(13, 148, 136, 0.85)',
                      hoverBackgroundColor: '#0f766e',
                      borderRadius: 3,
                      maxBarThickness: 20,
                      order: 2
                    },
                    {
                      type: 'bar',
                      label: 'Total QR Tickets',
                      data: allDaysChartData.qr,
                      backgroundColor: 'rgba(124, 58, 237, 0.85)',
                      hoverBackgroundColor: '#6d28d9',
                      borderRadius: 3,
                      maxBarThickness: 20,
                      order: 3
                    },
                    {
                      type: 'bar',
                      label: 'ONDC Mobility Rides',
                      data: allDaysChartData.ondc,
                      backgroundColor: 'rgba(217, 119, 6, 0.85)',
                      hoverBackgroundColor: '#b45309',
                      borderRadius: 3,
                      maxBarThickness: 20,
                      order: 4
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
                        label: function (ctx) {
                          const isAvail = allDaysChartData.availability[ctx.dataIndex];
                          if (!isAvail) {
                            return ctx.datasetIndex === 0
                              ? ' Telemetry: Not Available (Prior to collection start)'
                              : '';
                          }
                          const val = ctx.parsed.y;
                          if (val === null || val === undefined) return '';
                          return ` ${ctx.dataset.label}: ${val.toLocaleString('en-IN')} trips`;
                        }
                      }
                    }
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373',
                        maxRotation: 45
                      }
                    },
                    y: {
                      grid: { color: '#f5f5f5' },
                      border: { display: false },
                      ticks: {
                        font: { family: CHART_FONT, size: 10 },
                        color: '#737373',
                        callback: function (val) {
                          return val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val;
                        }
                      }
                    }
                  }
                }}
              />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-neutral-400">
                {isLoading ? 'Loading multi-day historical archive...' : 'No historical records available'}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ARCHIVED DAILY SNAPSHOTS & TELEMETRY LOGS (EXECUTIVE REDESIGN)            */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
        {/* Section Header */}
        <div className="px-4 py-4 sm:px-6 sm:py-5 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-[15px] sm:text-base font-semibold text-slate-900 tracking-tight">
              Daily Telemetry Archive
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {availableDays.length} recorded {availableDays.length === 1 ? 'snapshot' : 'snapshots'}
              {displayedRange.length - availableDays.length > 0 && (
                <span> · {displayedRange.length - availableDays.length} unrecorded</span>
              )}
              <span className="hidden sm:inline"> · Click any row to inspect full breakdown</span>
            </p>
          </div>

          <div className="inline-flex items-center bg-slate-100/90 p-0.5 rounded-lg border border-slate-200/80 text-xs font-medium self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setSnapshotFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-all tabular-nums ${
                snapshotFilter === 'all'
                  ? 'bg-white text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({displayedRange.length})
            </button>
            <button
              type="button"
              onClick={() => setSnapshotFilter('recorded')}
              className={`px-3 py-1.5 rounded-md transition-all tabular-nums ${
                snapshotFilter === 'recorded'
                  ? 'bg-white text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Recorded ({availableDays.length})
            </button>
          </div>
        </div>

        {/* Mobile List (< md) */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredSnapshots.length > 0 ? (
            filteredSnapshots.map(row => {
              const total = row.total_tickets || row.totalTickets || 0;
              const ncmc = row.ncmc_cards || row.noOfNCMCcard || 0;
              const qr = row.total_qr || row.noOfTotal_QR || 0;
              const ondc = row.ondc_rides || row.noOfONDCQR || 0;
              const isLive = row.isAvailable && row.daysAgo === 0;
              const parsed = formatReadableDate(row.date);
              const volPct = total > 0 ? Math.max(6, Math.round((total / peakTotalInView) * 100)) : 0;
              const ncmcPct = total > 0 ? Math.round((ncmc / total) * 100) : 0;
              const qrPct = total > 0 ? Math.round((qr / total) * 100) : 0;
              const ondcPct = total > 0 ? Math.round((ondc / total) * 100) : 0;

              return (
                <button
                  key={row.date}
                  type="button"
                  onClick={() => handleOpenInspectPopup(row.date, row)}
                  className={`w-full text-left px-4 py-3.5 transition-colors active:bg-slate-50 ${
                    row.isAvailable ? 'bg-white' : 'bg-slate-50/50'
                  }`}
                >
                  {/* Top Row: Date & Total */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-slate-900 tracking-tight">
                          {parsed.short}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {parsed.weekday}
                        </span>
                        {row.label && (
                          <span className="text-[11px] font-medium text-slate-500 truncate">
                            · {row.label}
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 text-[11px]">
                        {row.isAvailable ? (
                          isLive ? (
                            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Live Feed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                              Dayclose Verified
                            </span>
                          )
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            Not Recorded
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="text-right tabular-nums">
                        {row.isAvailable ? (
                          <>
                            <div className="text-[16px] font-bold text-slate-950 tracking-tight leading-tight">
                              {total.toLocaleString('en-IN')}
                            </div>
                            <div className="mt-1 w-20 h-1 bg-slate-100 rounded-full overflow-hidden ml-auto">
                              <div
                                className={`h-full rounded-full ${isLive ? 'bg-emerald-500' : 'bg-slate-900'}`}
                                style={{ width: `${volPct}%` }}
                              />
                            </div>
                          </>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 flex-shrink-0" />
                    </div>
                  </div>

                  {/* Clean Neutral 3-Column Breakdown */}
                  {row.isAvailable && (
                    <div className="mt-3 grid grid-cols-3 divide-x divide-slate-200/80 rounded-lg bg-slate-50/80 border border-slate-200/70 py-2 tabular-nums">
                      <div className="px-2.5">
                        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                          <span>NCMC</span>
                          <span className="text-slate-400">{ncmcPct}%</span>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-slate-900">
                          {ncmc.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="px-2.5">
                        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                          <span>QR</span>
                          <span className="text-slate-400">{qrPct}%</span>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-slate-900">
                          {qr.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="px-2.5">
                        <div className="flex items-center justify-between text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                          <span>ONDC</span>
                          <span className="text-slate-400">{ondcPct}%</span>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-slate-900">
                          {ondc.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  )}
                </button>
              );
            })
          ) : (
            <div className="py-12 text-center text-xs text-slate-400">
              No matching snapshots found.
            </div>
          )}
        </div>

        {/* Desktop Table (>= md) */}
        <div className="hidden md:block overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-slate-200/90 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-6 pr-4 sticky left-0 bg-slate-50/95 backdrop-blur-xs z-10">
                  Date
                </th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Total Passengers</th>
                <th className="py-3 px-4 text-right">Singara NCMC</th>
                <th className="py-3 px-4 text-right">Total QR</th>
                <th className="py-3 px-4 text-right">ONDC Mobility</th>
                <th className="py-3 pl-4 pr-6 text-right w-14">
                  <span className="sr-only">Inspect</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[13px]">
              {filteredSnapshots.length > 0 ? (
                filteredSnapshots.map(row => {
                  const total = row.total_tickets || row.totalTickets || 0;
                  const ncmc = row.ncmc_cards || row.noOfNCMCcard || 0;
                  const qr = row.total_qr || row.noOfTotal_QR || 0;
                  const ondc = row.ondc_rides || row.noOfONDCQR || 0;
                  const isLive = row.isAvailable && row.daysAgo === 0;
                  const parsed = formatReadableDate(row.date);
                  const volPct = total > 0 ? Math.max(6, Math.round((total / peakTotalInView) * 100)) : 0;
                  const ncmcPct = total > 0 ? Math.round((ncmc / total) * 100) : 0;
                  const qrPct = total > 0 ? Math.round((qr / total) * 100) : 0;
                  const ondcPct = total > 0 ? Math.round((ondc / total) * 100) : 0;

                  return (
                    <tr
                      key={row.date}
                      onClick={() => handleOpenInspectPopup(row.date, row)}
                      className={`group cursor-pointer transition-colors ${
                        row.isAvailable
                          ? 'bg-white hover:bg-slate-50/90'
                          : 'bg-slate-50/40 hover:bg-slate-50/80 text-slate-400'
                      }`}
                    >
                      {/* Date */}
                      <td className="py-3.5 pl-6 pr-4 sticky left-0 bg-white group-hover:bg-slate-50/90 transition-colors z-10 whitespace-nowrap">
                        <div className="font-semibold text-slate-900 leading-snug">
                          {parsed.primary}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {parsed.weekday}
                          {row.label ? ` · ${row.label}` : ''}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {row.isAvailable ? (
                          isLive ? (
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Live Feed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                              Dayclose
                            </span>
                          )
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                            Not Recorded
                          </span>
                        )}
                      </td>

                      {/* Total Passengers + Relative Volume Bar */}
                      <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                        {row.isAvailable ? (
                          <div className="inline-flex flex-col items-end">
                            <span className="font-semibold text-slate-950">
                              {total.toLocaleString('en-IN')}
                            </span>
                            <div className="w-24 h-1 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  isLive ? 'bg-emerald-500' : 'bg-slate-800'
                                }`}
                                style={{ width: `${volPct}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* Singara NCMC */}
                      <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                        {row.isAvailable ? (
                          <div>
                            <span className="font-medium text-slate-800">
                              {ncmc.toLocaleString('en-IN')}
                            </span>
                            <span className="ml-1.5 text-[11px] text-slate-400">
                              {ncmcPct}%
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* Total QR */}
                      <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                        {row.isAvailable ? (
                          <div>
                            <span className="font-medium text-slate-800">
                              {qr.toLocaleString('en-IN')}
                            </span>
                            <span className="ml-1.5 text-[11px] text-slate-400">
                              {qrPct}%
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* ONDC Mobility */}
                      <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                        {row.isAvailable ? (
                          <div>
                            <span className="font-medium text-slate-800">
                              {ondc.toLocaleString('en-IN')}
                            </span>
                            <span className="ml-1.5 text-[11px] text-slate-400">
                              {ondcPct}%
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-300">—</span>
                        )}
                      </td>

                      {/* Subtle Row Action */}
                      <td className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-400 group-hover:text-slate-900 group-hover:bg-slate-200/60 transition-colors">
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400 text-xs">
                    No historical records available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* INSPECT SNAPSHOT POPUP MODAL                                          */}
      {/* ===================================================================== */}
      {inspectModal && (() => {
        const { date, summaryRow, fullData, loading } = inspectModal;
        const effective = fullData || summaryRow;
        const hasRecord = Boolean(effective && (effective.total_tickets > 0 || effective.totalTickets > 0));
        const tb = fullData?.ticket_breakdown || {};
        const totalPax = effective?.total_tickets || effective?.totalTickets || 0;
        const ncmc = effective?.ncmc_cards || effective?.noOfNCMCcard || 0;
        const totalQr = effective?.total_qr || effective?.noOfTotal_QR || 0;
        const ondc = effective?.ondc_rides || effective?.noOfONDCQR || 0;

        const parsedDate = (() => {
          const d = new Date(`${date}T00:00:00`);
          if (Number.isNaN(d.getTime())) return { full: date, weekday: '' };
          return {
            full: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
            weekday: d.toLocaleDateString('en-IN', { weekday: 'short' })
          };
        })();

        const formatStationName = (raw) => {
          if (!raw) return '';
          const ACRONYMS = new Set(['CMBT', 'LIC', 'AG', 'DMS', 'MGR', 'MG', 'IT', 'IIT', 'MRTS', 'T']);
          return raw
            .trim()
            .split(/(\s+|-)/)
            .map(part => {
              const upper = part.toUpperCase();
              if (ACRONYMS.has(upper)) return upper;
              if (!/[a-zA-Z]/.test(part)) return part;
              return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
            })
            .join('');
        };

        const formatShare = (val, base) => {
          if (!base || base <= 0) return '0%';
          const pct = (val / base) * 100;
          if (pct > 0 && pct < 0.1) return '<0.1%';
          return `${pct.toFixed(1)}%`;
        };

        // Compute Corridor breakdown & top 5 stations if station_data exists
        const stationLines = Array.isArray(fullData?.station_data) ? fullData.station_data : [];
        const lineBreakdown = [
          { id: '01', name: 'Blue Line', color: 'bg-blue-600', dot: 'bg-blue-600' },
          { id: '02', name: 'Green Line', color: 'bg-emerald-600', dot: 'bg-emerald-600' },
          { id: '04', name: 'Yellow Line', color: 'bg-amber-500', dot: 'bg-amber-500' }
        ].map(spec => {
          const lObj = stationLines.find(s => s.line === spec.id || s.line === String(parseInt(spec.id, 10)));
          const vals = lObj?.series?.[0]?.data || [];
          const total = vals.reduce((a, b) => a + (Number(b) || 0), 0);
          return { ...spec, total };
        });
        const lineGrandTotal = lineBreakdown.reduce((a, b) => a + b.total, 0);

        const stationList = [];
        stationLines.forEach(lObj => {
          const cats = lObj.categories || [];
          const vals = lObj.series?.[0]?.data || [];
          cats.forEach((c, idx) => {
            const name = c.trim();
            const existing = stationList.find(s => s.name === name);
            const v = Number(vals[idx] || 0);
            if (existing) existing.count += v;
            else stationList.push({ name, count: v });
          });
        });
        const topStations = stationList.sort((a, b) => b.count - a.count).slice(0, 5);
        const topStationMax = Math.max(1, topStations[0]?.count || 1);

        const channels = [
          { label: 'Singara Chennai NCMC', group: 'NCMC', val: ncmc },
          { label: 'Paper QR', group: 'QR', val: tb.noOfPaperQR || 0 },
          { label: 'SVP QR', group: 'QR', val: tb.noOfSVP || 0 },
          { label: 'Mobile QR', group: 'QR', val: tb.noOfMobileQR || 0 },
          { label: 'WhatsApp QR', group: 'QR', val: tb.noOfWhatsAppQR || 0 },
          { label: 'Paytm QR', group: 'QR', val: tb.noOfPaytmQR || 0 },
          { label: 'PhonePe QR', group: 'QR', val: tb.noOfPhonePeQR || 0 },
          { label: 'CUMTA Integrated QR', group: 'QR', val: tb.noOfCumtaQR || 0 },
          { label: 'Rapido ONDC', group: 'ONDC', val: tb.noOfRapidoQR || 0 },
          { label: 'Uber ONDC', group: 'ONDC', val: tb.noOfUberQR || 0 },
          { label: 'RedBus ONDC', group: 'ONDC', val: tb.noOfRedBusQR || 0 },
          { label: 'Namma Yatri ONDC', group: 'ONDC', val: tb.noOfJusPayQR || 0 }
        ]
          .filter(c => c.val > 0)
          .sort((a, b) => b.val - a.val);

        const maxChannelVal = Math.max(1, channels[0]?.val || 1);
        const isLiveSlot = summaryRow?.daysAgo === 0 || fullData?.updated_slot === 'live';

        return (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-950/50 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            onClick={() => setInspectModal(null)}
          >
            <div
              className="bg-white rounded-t-2xl sm:rounded-2xl max-w-2xl w-full max-h-[88vh] flex flex-col shadow-[0_24px_60px_rgba(15,23,42,0.22)] border border-slate-200/90 overflow-hidden animate-in fade-in duration-150"
              onClick={e => e.stopPropagation()}
            >
              {/* Mobile Drag Handle */}
              <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-white">
                <span className="w-10 h-1 rounded-full bg-slate-200" />
              </div>

              {/* Clean Executive Header */}
              <div className="px-5 py-4 sm:px-6 border-b border-slate-200/80 flex items-start justify-between gap-4 bg-white">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-slate-950 tracking-tight">
                      {parsedDate.full}
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      {parsedDate.weekday}
                      {summaryRow?.label ? ` · ${summaryRow.label}` : ''}
                    </span>
                    {hasRecord && (
                      isLiveSlot ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Feed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          {fullData?.updated_slot === 'dayclose' ? 'Dayclose Verified' : (fullData?.updated_slot || 'Archived')}
                        </span>
                      )
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 tabular-nums">
                    {fullData?.created_at
                      ? `Snapshot recorded ${new Date(fullData.created_at).toLocaleString('en-IN', {
                          timeZone: 'Asia/Kolkata',
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })} IST`
                      : `Daily Telemetry Snapshot · ${date}`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setInspectModal(null)}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-xs">
                {loading && !hasRecord ? (
                  <div className="py-12 text-center text-slate-500">
                    Fetching telemetry snapshot for {parsedDate.full}...
                  </div>
                ) : !hasRecord ? (
                  <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2 text-center">
                    <AlertCircle className="w-6 h-6 text-slate-400 mx-auto" />
                    <div className="text-sm font-semibold text-slate-900">
                      No Snapshot Recorded for {parsedDate.full}
                    </div>
                    <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                      No background sync ran on this date, and CMRL's live API only retains today and yesterday.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Unified 4-Column KPI Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 rounded-xl border border-slate-200/90 bg-slate-50/50 overflow-hidden tabular-nums">
                      <div className="p-3.5 sm:p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <Users className="w-3.5 h-3.5 text-slate-400" />
                          <span>Total Riders</span>
                        </div>
                        <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mt-1">
                          {totalPax.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10.5px] text-slate-400 mt-0.5">All ticketing modes</div>
                      </div>

                      <div className="p-3.5 sm:p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                          <span>Singara NCMC</span>
                        </div>
                        <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mt-1">
                          {ncmc.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10.5px] text-slate-500 mt-0.5">
                          {formatShare(ncmc, totalPax)} of total
                        </div>
                      </div>

                      <div className="p-3.5 sm:p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <QrCode className="w-3.5 h-3.5 text-slate-400" />
                          <span>Total QR</span>
                        </div>
                        <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mt-1">
                          {totalQr.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10.5px] text-slate-500 mt-0.5">
                          {formatShare(totalQr, totalPax)} of total
                        </div>
                      </div>

                      <div className="p-3.5 sm:p-4">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                          <span>ONDC Mobility</span>
                        </div>
                        <div className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mt-1">
                          {ondc.toLocaleString('en-IN')}
                        </div>
                        <div className="text-[10.5px] text-slate-500 mt-0.5">
                          {formatShare(ondc, totalPax)} of total
                        </div>
                      </div>
                    </div>

                    {loading && (
                      <div className="text-[11px] text-slate-400 italic">
                        Loading corridor, station, and channel breakdown...
                      </div>
                    )}

                    {/* Corridor Breakdown */}
                    {lineGrandTotal > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Line-by-Line Gate Entries
                          </h4>
                          <span className="text-xs font-semibold text-slate-700 tabular-nums">
                            {lineGrandTotal.toLocaleString('en-IN')} entries
                          </span>
                        </div>

                        <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white space-y-3">
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
                            {lineBreakdown.map(l => (
                              <div
                                key={l.id}
                                className={`${l.color} h-full first:rounded-l-full last:rounded-r-full`}
                                style={{ width: `${Math.max(1.5, (l.total / lineGrandTotal) * 100)}%` }}
                              />
                            ))}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 pt-0.5 tabular-nums">
                            {lineBreakdown.map(l => (
                              <div key={l.id} className="flex items-center justify-between sm:block">
                                <div className="flex items-center gap-1.5 text-[11.5px] font-medium text-slate-600">
                                  <span className={`w-2 h-2 rounded-full ${l.dot}`} />
                                  <span>{l.name}</span>
                                </div>
                                <div className="sm:mt-1 flex items-baseline gap-1.5">
                                  <span className="text-sm font-semibold text-slate-950">
                                    {l.total.toLocaleString('en-IN')}
                                  </span>
                                  <span className="text-[11px] text-slate-400">
                                    {formatShare(l.total, lineGrandTotal)}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Top 5 Busiest Stations (Full Names + Relative Bars) */}
                    {topStations.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Top 5 Busiest Stations
                          </h4>
                          <span className="text-[11px] text-slate-400">
                            Share of gate entries
                          </span>
                        </div>

                        <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden bg-white">
                          {topStations.map((st, idx) => {
                            const barPct = Math.max(8, Math.round((st.count / topStationMax) * 100));
                            return (
                              <div
                                key={st.name}
                                className="px-3.5 py-2.5 flex items-center justify-between gap-3 tabular-nums"
                              >
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                  <span className="font-mono text-[11px] font-semibold text-slate-400 w-5 flex-shrink-0">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="text-[12.5px] font-semibold text-slate-900 truncate" title={st.name}>
                                      {formatStationName(st.name)}
                                    </div>
                                    <div className="mt-1 w-full max-w-[200px] h-1 bg-slate-100 rounded-full overflow-hidden">
                                      <div
                                        className="h-full rounded-full bg-slate-800"
                                        style={{ width: `${barPct}%` }}
                                      />
                                    </div>
                                  </div>
                                </div>

                                <div className="text-right flex-shrink-0">
                                  <span className="text-[13px] font-semibold text-slate-950">
                                    {st.count.toLocaleString('en-IN')}
                                  </span>
                                  {lineGrandTotal > 0 && (
                                    <span className="ml-2 text-[11px] text-slate-400 inline-block w-10 text-right">
                                      {formatShare(st.count, lineGrandTotal)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Ticketing Channel Breakdown (Sorted 2-Column Executive Grid) */}
                    {channels.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Ticketing Channel Breakdown
                          </h4>
                          <span className="text-[11px] text-slate-400 tabular-nums">
                            {channels.length} active channels · Sorted by volume
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 rounded-xl border border-slate-200/80 bg-white px-4 py-3 tabular-nums">
                          {channels.map(ch => {
                            const relPct = Math.max(2, Math.round((ch.val / maxChannelVal) * 100));
                            return (
                              <div
                                key={ch.label}
                                className="py-2 border-b border-slate-100 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="text-[12px] font-medium text-slate-800 truncate" title={ch.label}>
                                      {ch.label}
                                    </span>
                                    <span className="text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 flex-shrink-0">
                                      {ch.group}
                                    </span>
                                  </div>
                                  <div className="flex items-baseline gap-1.5 flex-shrink-0">
                                    <span className="text-[12.5px] font-semibold text-slate-950">
                                      {ch.val.toLocaleString('en-IN')}
                                    </span>
                                    <span className="text-[10.5px] text-slate-400 w-9 text-right">
                                      {formatShare(ch.val, totalPax)}
                                    </span>
                                  </div>
                                </div>
                                <div className="mt-1.5 w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-slate-700/85"
                                    style={{ width: `${relPct}%` }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Station Parking Summary */}
                    {fullData?.parking_summary && (
                      <div className="px-4 py-3 rounded-xl bg-slate-50/70 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 tabular-nums">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                          <Car className="w-4 h-4 text-slate-500" />
                          <span>Station Parking</span>
                        </div>
                        <div className="flex items-center divide-x divide-slate-200 text-xs">
                          <div className="pr-3.5 text-slate-500">
                            Total{' '}
                            <span className="font-semibold text-slate-950 ml-1">
                              {(fullData.parking_summary.totalVehicles ?? fullData.parking_summary.totalTickets ?? 0).toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="px-3.5 text-slate-500">
                            2W{' '}
                            <span className="font-semibold text-slate-900 ml-1">
                              {(fullData.parking_summary.twoWheeler || 0).toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="pl-3.5 text-slate-500">
                            4W{' '}
                            <span className="font-semibold text-slate-900 ml-1">
                              {(fullData.parking_summary.fourWheeler || 0).toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Clean Footer */}
              <div className="px-5 py-3.5 sm:px-6 bg-slate-50/80 border-t border-slate-200/80 flex items-center justify-between gap-3">
                {hasRecord && onSelectDate ? (
                  <button
                    type="button"
                    onClick={() => {
                      setInspectModal(null);
                      onSelectDate(date);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors"
                  >
                    <span>Open in PHPDT Traffic View</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setInspectModal(null)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}