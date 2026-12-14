import React, { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { formatHourLabel } from '../utils/timeFormat';

export default function LiveBadge({
  isLive = true,
  lastUpdated,
  onRefresh,
  isRefreshing,
  refreshToast
}) {
  const [showFallbackInfo, setShowFallbackInfo] = useState(false);

  return (
    <div className="relative flex items-center gap-1 sm:gap-2 flex-shrink-0">
      {/* Toast notification message on refresh */}
      {refreshToast && (
        <div className="absolute right-0 -bottom-10 sm:bottom-auto sm:-left-64 z-50 pointer-events-none whitespace-nowrap px-3 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-medium shadow-md flex items-center gap-1.5 animate-in fade-in zoom-in-95 duration-150">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span>{refreshToast}</span>
        </div>
      )}

      {/* Fallback Mode Indicator Pill (hover or click for details) */}
      <div
        className="relative"
        onMouseEnter={() => setShowFallbackInfo(true)}
        onMouseLeave={() => setShowFallbackInfo(false)}
      >
        <button
          type="button"
          onClick={() => setShowFallbackInfo(prev => !prev)}
          title="Live data is missing"
          className="inline-flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs cursor-pointer hover:bg-amber-100/80 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="tracking-wide uppercase text-[9px] sm:text-[10px] font-bold">
            <span className="hidden xs:inline">Fallback Mode</span>
            <span className="xs:hidden">Fallback</span>
          </span>
        </button>

        {showFallbackInfo && (
          <div className="absolute right-0 top-full mt-2 z-50 w-56 rounded-xl bg-slate-900 px-3 py-2 text-[11px] font-medium text-white shadow-lg">
            Live data is missing — showing offline fallback sample data.
          </div>
        )}
      </div>

      {lastUpdated && (
        <span className="text-xs text-slate-500 hidden md:inline-block font-mono">
          Updated {formatHourLabel(lastUpdated)}
        </span>
      )}

      {onRefresh && (
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Telemetry Status (Cached for 15 minutes to protect CMRL servers)"
          className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all border border-slate-200/80 bg-white active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
        </button>
      )}
    </div>
  );
}
