import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Calendar,
  Search
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { formatSegmentFriendly, formatSegmentCode } from '../services/api';
import { formatHourLabel, formatTimeRange } from '../utils/timeFormat';
import '../chartConfig';

const CHART_FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const CORRIDORS = {
  line1: {
    shortName: 'Blue (01)',
    fullName: 'Blue Line',
    name: 'Line 01 (Blue Line)',
    dotClass: 'bg-blue-600',
    barColor: '#2563eb',
    barHover: '#1d4ed8',
    dirAKey: 'saPtoSWDViewModel',
    dirBKey: 'swDtoSAPViewModel',
    dirATitle: 'Chennai Airport to Wimco Nagar Depot',
    dirBTitle: 'Wimco Nagar Depot to Chennai Airport',
    dirALabel: 'Direction A · Northbound',
    dirBLabel: 'Direction B · Southbound'
  },
  line2: {
    shortName: 'Green (02)',
    fullName: 'Green Line',
    name: 'Line 02 (Green Line)',
    dotClass: 'bg-emerald-600',
    barColor: '#059669',
    barHover: '#047857',
    dirAKey: 'scCtoSMMViewModel',
    dirBKey: 'smMtoSCCViewModel',
    dirATitle: 'Puratchi Thalaivar Dr. M.G.R Central to St. Thomas Mount',
    dirBTitle: 'St. Thomas Mount to Puratchi Thalaivar Dr. M.G.R Central',
    dirALabel: 'Direction A · Outbound',
    dirBLabel: 'Direction B · Inbound'
  },
  line4: {
    shortName: 'Yellow (04)',
    fullName: 'Yellow Line',
    name: 'Corridor 04 (Yellow Line)',
    dotClass: 'bg-amber-500',
    barColor: '#fbbf24',
    barHover: '#f59e0b',
    dirAKey: 'poBtoSVAViewModel',
    dirBKey: 'svAtoPOBViewModel',
    dirATitle: 'Poonamallee Bypass to Vadapalani',
    dirBTitle: 'Vadapalani to Poonamallee Bypass',
    dirALabel: 'Direction A · Eastbound',
    dirBLabel: 'Direction B · Westbound'
  }
};

export default function PHPDTView({
  phpdtData,
  selectedDate,
  setSelectedDate,
  isLoading
}) {
  const [selectedCorridor, setSelectedCorridor] = useState('line1');
  const [segmentSearch, setSegmentSearch] = useState('');
  const [displayMode, setDisplayMode] = useState('friendly'); // 'friendly' | 'code'

  const currentCorridor = CORRIDORS[selectedCorridor] || CORRIDORS.line1;

  const parseViewModel = (viewModelArray) => {
    if (!viewModelArray || !viewModelArray.length) return null;
    const item = viewModelArray[0];

    const labels = [];
    const codeLabels = [];
    const counts = [];
    const rawKeys = [];
    const ignore = ['transfromdate', 'transtodate', 'sap', 'swd', 'smm', 'scc', 'pob', 'sva', 'sva4'];

    Object.keys(item).forEach(key => {
      if (!ignore.includes(key.toLowerCase()) && typeof item[key] === 'number') {
        labels.push(formatSegmentFriendly(key));
        codeLabels.push(formatSegmentCode(key));
        counts.push(item[key]);
        rawKeys.push(key);
      }
    });

    const maxCount = counts.length ? Math.max(...counts) : 0;
    const maxIdx = counts.indexOf(maxCount);

    const fromT = item.transfromdate
      ? formatHourLabel(item.transfromdate)
      : formatHourLabel('09:00');
    const toT = item.transtodate
      ? formatHourLabel(item.transtodate)
      : formatHourLabel('10:00');

    return {
      labels,
      codeLabels,
      counts,
      rawKeys,
      peakWindow: `${fromT} – ${toT}`,
      peakSegment: labels[maxIdx] || '—',
      peakCode: codeLabels[maxIdx] || '—',
      maxCount,
      totalPax: counts.reduce((a, b) => a + b, 0)
    };
  };

  const parsedDirA = useMemo(
    () => parseViewModel(phpdtData?.[currentCorridor.dirAKey]),
    [phpdtData, currentCorridor]
  );

  const parsedDirB = useMemo(
    () => parseViewModel(phpdtData?.[currentCorridor.dirBKey]),
    [phpdtData, currentCorridor]
  );

  const tableData = useMemo(() => {
    if (!parsedDirA) return [];

    return parsedDirA.labels
      .map((friendlyName, i) => {
        const code = parsedDirA.codeLabels[i];
        const countA = parsedDirA.counts[i] || 0;
        const bIdx = parsedDirB ? parsedDirB.labels.length - 1 - i : 0;
        const countB = parsedDirB ? parsedDirB.counts[bIdx] || 0 : 0;

        return {
          friendlyName,
          code,
          countA,
          countB,
          totalCombined: countA + countB,
          isPeakA: parsedDirA.maxCount > 0 && countA === parsedDirA.maxCount,
          isPeakB: (parsedDirB?.maxCount || 0) > 0 && countB === parsedDirB.maxCount
        };
      })
      .filter(row => {
        if (!segmentSearch) return true;
        const q = segmentSearch.toLowerCase();
        return (
          row.friendlyName.toLowerCase().includes(q) ||
          row.code.toLowerCase().includes(q)
        );
      });
  }, [parsedDirA, parsedDirB, segmentSearch]);

  const renderDirectionChart = (parsed, title, directionLabel) => {
    if (!parsed) return null;

    return (
      <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-3.5 sm:mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${currentCorridor.dotClass}`} />
              <h3
                className="text-xs sm:text-sm font-semibold"
                style={{ color: currentCorridor.barColor }}
              >
                {title}
              </h3>
            </div>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
              {directionLabel} · Peak window {parsed.peakWindow} · Max at{' '}
              <span className="font-semibold text-neutral-800">{parsed.peakSegment}</span> ({parsed.maxCount.toLocaleString('en-IN')} pax)
            </p>
          </div>

          <div className="flex items-center gap-3 text-[11px] sm:text-xs text-neutral-500 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-[2px]"
                style={{ backgroundColor: currentCorridor.barColor }}
              />
              Section load
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-red-600" />
              Peak bottleneck
            </span>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar pb-1 -mx-3.5 sm:mx-0 px-3.5 sm:px-0">
          <div className="min-w-[620px] sm:min-w-[740px] h-[220px] sm:h-[280px]">
            <Bar
              data={{
                labels: displayMode === 'friendly' ? parsed.labels : parsed.codeLabels,
                datasets: [
                  {
                    label: 'Passengers',
                    data: parsed.counts,
                    backgroundColor: parsed.counts.map(v =>
                      v > 0 && v === parsed.maxCount ? '#dc2626' : currentCorridor.barColor
                    ),
                    hoverBackgroundColor: parsed.counts.map(v =>
                      v > 0 && v === parsed.maxCount ? '#b91c1c' : currentCorridor.barHover
                    ),
                    borderRadius: 2,
                    maxBarThickness: 22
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
                      title: ctx => {
                        const idx = ctx[0].dataIndex;
                        return `${parsed.labels[idx]} (${parsed.codeLabels[idx]})`;
                      },
                      label: ctx => `${ctx.parsed.y.toLocaleString('en-IN')} passengers / hr`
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
          </div>
        </div>
      </section>
    );
  };

  const peakOverall = useMemo(() => {
    const aMax = parsedDirA?.maxCount || 0;
    const bMax = parsedDirB?.maxCount || 0;
    if (bMax >= aMax && parsedDirB) {
      return {
        maxCount: bMax,
        segment: displayMode === 'friendly' ? parsedDirB.peakSegment : parsedDirB.peakCode,
        window: parsedDirB.peakWindow,
        dir: currentCorridor.dirBLabel
      };
    }
    if (parsedDirA) {
      return {
        maxCount: aMax,
        segment: displayMode === 'friendly' ? parsedDirA.peakSegment : parsedDirA.peakCode,
        window: parsedDirA.peakWindow,
        dir: currentCorridor.dirALabel
      };
    }
    return { maxCount: 0, segment: '—', window: '—', dir: '' };
  }, [parsedDirA, parsedDirB, displayMode, currentCorridor]);

  return (
    <div className="space-y-4 sm:space-y-6 text-neutral-900">
      {/* Mobile PHPDT Hero Card */}
      <section className="md:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-5 text-white shadow-[0_14px_34px_rgba(14,52,112,0.26)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/15 blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Peak Hour Load
            </span>

            <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white text-slate-900 text-[11px] font-bold shadow-sm cursor-pointer flex-shrink-0">
              <Calendar className="w-3 h-3 text-blue-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                className="bg-transparent border-none text-slate-900 font-bold tabular-nums focus:outline-hidden cursor-pointer text-[11px] w-[102px]"
              />
            </label>
          </div>

          <div className="mt-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[42px] font-extrabold leading-none tracking-tight text-white tabular-nums">
                {peakOverall.maxCount.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-semibold text-blue-200">pax/hr</span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-blue-100/90 truncate">
              Peak: <strong className="text-white">{peakOverall.segment}</strong> · {peakOverall.window}
            </p>
          </div>
        </div>
      </section>

      {/* Operational Header Strip (Desktop & Tablet) */}
      <div className="hidden md:flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 sm:pb-4 border-b border-neutral-200">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-neutral-950 tracking-tight">
            Peak Hour Per Direction Traffic (PHPDT)
          </h2>
        </div>

        <label className="inline-flex items-center gap-2 self-start sm:self-auto px-2.5 py-1.5 rounded-md bg-white border border-neutral-200 hover:border-neutral-300 text-xs transition-colors cursor-pointer shadow-2xs">
          <Calendar className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-neutral-500 font-medium">Date:</span>
          <input
            type="date"
            value={selectedDate}
            onChange={e => setSelectedDate(e.target.value)}
            className="bg-transparent border-none text-neutral-900 font-medium tabular-nums focus:outline-hidden cursor-pointer text-xs"
          />
        </label>
      </div>

      {/* Controls Row: Corridor Switcher & Label Format */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Corridor Switcher (3 equal columns on mobile) */}
        <div className="grid grid-cols-3 sm:inline-flex bg-white sm:bg-neutral-100 p-1 sm:p-0.5 rounded-2xl sm:rounded-lg border border-slate-200/80 sm:border-neutral-200/80 shadow-[0_4px_16px_rgba(15,23,42,0.04)] sm:shadow-none text-[11px] sm:text-xs w-full sm:w-auto">
          {Object.entries(CORRIDORS).map(([key, cfg]) => {
            const isActive = selectedCorridor === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedCorridor(key)}
                className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-md font-medium transition-colors text-center ${
                  isActive
                    ? 'bg-emerald-600 text-white sm:bg-white sm:text-neutral-950 shadow-xs sm:shadow-2xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900'
                }`}
              >
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dotClass}`} />
                <span className="hidden sm:inline">{cfg.fullName}</span>
                <span className="sm:hidden font-semibold">{cfg.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
          <span className="text-neutral-500 text-[11px] hidden sm:inline">Labels:</span>
          <div className="grid grid-cols-2 sm:inline-flex bg-neutral-100 p-0.5 rounded-md border border-neutral-200/80 w-full sm:w-auto text-[11px]">
            <button
              onClick={() => setDisplayMode('friendly')}
              className={`px-2.5 py-1 rounded-[5px] font-medium transition-colors text-center ${
                displayMode === 'friendly'
                  ? 'bg-white text-neutral-950 shadow-2xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Station Names
            </button>
            <button
              onClick={() => setDisplayMode('code')}
              className={`px-2.5 py-1 rounded-[5px] font-medium transition-colors text-center ${
                displayMode === 'code'
                  ? 'bg-white text-neutral-950 shadow-2xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Codes (SAP-SME)
            </button>
          </div>
        </div>
      </div>

      {/* Direction Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {[
          {
            parsed: parsedDirA,
            title: currentCorridor.dirATitle,
            label: currentCorridor.dirALabel,
            fallbackWindow: formatTimeRange('09:00', '10:00'),
            Icon: ArrowRight
          },
          {
            parsed: parsedDirB,
            title: currentCorridor.dirBTitle,
            label: currentCorridor.dirBLabel,
            fallbackWindow: formatTimeRange('19:00', '20:00'),
            Icon: ArrowLeft
          }
        ].map(({ parsed, title, label, fallbackWindow, Icon }) => (
          <div
            key={label}
            className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700">
                  <span className={`w-1.5 h-1.5 rounded-full ${currentCorridor.dotClass}`} />
                  <Icon className="w-3.5 h-3.5 text-neutral-500" />
                  {label}
                </span>
                <span className="text-[11px] font-medium text-neutral-500 tabular-nums bg-neutral-100 px-2 py-0.5 rounded">
                  {parsed ? parsed.peakWindow : fallbackWindow}
                </span>
              </div>

              <h3
                className="text-xs sm:text-sm font-semibold leading-snug"
                style={{ color: currentCorridor.barColor }}
              >
                {title}
              </h3>
            </div>

            <div className="mt-3.5 pt-3.5 border-t border-neutral-100 grid grid-cols-2 gap-3">
              <div className="min-w-0">
                <div className="text-[10.5px] font-medium text-neutral-500">
                  Peak bottleneck
                </div>
                <div
                  className="text-xs sm:text-sm font-semibold text-neutral-950 mt-0.5 truncate"
                  title={parsed?.peakSegment}
                >
                  {displayMode === 'friendly' ? parsed?.peakSegment || '—' : parsed?.peakCode || '—'}
                </div>
                {parsed?.peakCode && (
                  <div className="text-[10px] text-neutral-400 font-mono mt-0.5">
                    {parsed.peakCode}
                  </div>
                )}
              </div>

              <div>
                <div className="text-[10.5px] font-medium text-neutral-500">
                  Max hourly load
                </div>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-lg sm:text-xl font-bold text-neutral-950 tabular-nums tracking-tight">
                    {parsed ? parsed.maxCount.toLocaleString('en-IN') : '0'}
                  </span>
                  <span className="text-[11px] text-neutral-500">pax/hr</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Direction Charts */}
      {isLoading && !parsedDirA && !parsedDirB ? (
        <div className="bg-white rounded-xl border border-neutral-200 p-8 text-center text-xs text-neutral-400">
          Loading PHPDT corridor telemetry...
        </div>
      ) : (
        <>
          {renderDirectionChart(parsedDirA, currentCorridor.dirATitle, currentCorridor.dirALabel)}
          {renderDirectionChart(parsedDirB, currentCorridor.dirBTitle, currentCorridor.dirBLabel)}
        </>
      )}

      {/* Corridor Segment Data Matrix: Card List on Mobile, Sticky Table on Desktop */}
      <section className="bg-white rounded-2xl sm:rounded-xl border border-slate-200/80 sm:border-neutral-200 overflow-hidden shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-2xs">
        <div className="p-4 sm:p-5 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h3 className="text-xs sm:text-sm font-semibold text-neutral-950">
              Corridor Segment Matrix
            </h3>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter station or code..."
              value={segmentSearch}
              onChange={e => setSegmentSearch(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 sm:py-1.5 rounded-xl sm:rounded-md border border-neutral-200 bg-slate-50/70 sm:bg-white placeholder:text-neutral-400 focus:outline-hidden focus:border-neutral-400 transition-colors"
            />
          </div>
        </div>

        {/* Mobile Card List (< md) */}
        <div className="md:hidden divide-y divide-slate-100">
          {tableData.length > 0 ? (
            tableData.map(row => {
              const isBottleneck = row.isPeakA || row.isPeakB;
              return (
                <div key={row.code} className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {row.friendlyName}
                        </span>
                        {isBottleneck && (
                          <span className="flex-shrink-0 px-1.5 py-0.5 rounded-full text-[9.5px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            Peak
                          </span>
                        )}
                      </div>
                      <span className="text-[10.5px] font-mono text-slate-400">{row.code}</span>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-sm font-extrabold text-slate-950 tabular-nums">
                        {row.totalCombined.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400">combined</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between ${row.isPeakA ? 'bg-rose-50/70 border-rose-200 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200/70 text-slate-700'}`}>
                      <span className="text-slate-500 font-medium">Dir A</span>
                      <span className="tabular-nums">{row.countA.toLocaleString('en-IN')}</span>
                    </div>
                    <div className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between ${row.isPeakB ? 'bg-rose-50/70 border-rose-200 text-rose-800 font-bold' : 'bg-slate-50 border-slate-200/70 text-slate-700'}`}>
                      <span className="text-slate-500 font-medium">Dir B</span>
                      <span className="tabular-nums">{row.countB.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-xs text-neutral-400">
              {isLoading ? 'Loading segment data...' : 'No segments match your filter'}
            </div>
          )}
        </div>

        {/* Desktop Matrix Table (>= md) */}
        <div className="hidden md:block overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-xs min-w-[540px]">
            <thead className="bg-neutral-50/90 border-b border-neutral-200 text-neutral-500 font-semibold text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-2.5 px-3 sm:px-4 sticky left-0 bg-neutral-50 sticky-col-shadow z-10 min-w-[160px]">Corridor Segment</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Code</th>
                <th className="py-2.5 px-3 text-right whitespace-nowrap">Dir A (pax/hr)</th>
                <th className="py-2.5 px-3 text-right whitespace-nowrap">Dir B (pax/hr)</th>
                <th className="py-2.5 px-3 sm:px-4 text-right whitespace-nowrap">Combined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/70">
              {tableData.length > 0 ? (
                tableData.map(row => {
                  const isBottleneck = row.isPeakA || row.isPeakB;
                  return (
                    <tr
                      key={row.code}
                      className="hover:bg-neutral-50/70 transition-colors"
                    >
                      <td className="py-2.5 sm:py-3 px-3 sm:px-4 font-medium text-neutral-900 sticky left-0 bg-white sticky-col-shadow z-10">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate max-w-[140px] sm:max-w-none">{row.friendlyName}</span>
                          {isBottleneck && (
                            <span className="flex-shrink-0 inline-flex items-center gap-1 px-1.5 py-0.2 rounded text-[10px] font-bold bg-red-50 text-red-700 border border-red-200">
                              Peak
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-2.5 sm:py-3 px-3 font-mono text-neutral-500 text-[11px] whitespace-nowrap">
                        {row.code}
                      </td>
                      <td
                        className={`py-2.5 sm:py-3 px-3 text-right tabular-nums whitespace-nowrap ${
                          row.isPeakA ? 'font-bold text-red-700' : 'text-neutral-700 font-medium'
                        }`}
                      >
                        {row.countA.toLocaleString('en-IN')}
                      </td>
                      <td
                        className={`py-2.5 sm:py-3 px-3 text-right tabular-nums whitespace-nowrap ${
                          row.isPeakB ? 'font-bold text-red-700' : 'text-neutral-700 font-medium'
                        }`}
                      >
                        {row.countB.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 sm:py-3 px-3 sm:px-4 text-right font-bold text-neutral-950 tabular-nums whitespace-nowrap">
                        {row.totalCombined.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-neutral-400">
                    {isLoading ? 'Loading segment data...' : 'No segments match your filter'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
