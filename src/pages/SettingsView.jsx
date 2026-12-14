import React, { useState, useEffect } from 'react';
import {
  Database,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Download,
  Clock,
  X,
  ArrowLeft,
  Smartphone
} from 'lucide-react';
import { SystemMessage } from '@/components/ui/system-message';
import {
  getCacheStatus,
  clearTelemetryCache,
  FIFTEEN_MINUTES_MS
} from '../services/telemetryCache';
import { getLocalDailyArchive } from '../services/api';

export default function SettingsView({
  lastUpdated,
  onRefresh,
  isRefreshing,
  onBack,
  canInstallApp = false,
  isAppInstalled = false,
  onInstallApp
}) {
  const [cacheStatus, setCacheStatus] = useState(() => getCacheStatus());
  const [showClearCacheModal, setShowClearCacheModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [dailyArchiveCount, setDailyArchiveCount] = useState(0);

  const showToast = (message, type = 'success', duration = 4000) => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(prev => (prev?.message === message ? null : prev));
    }, duration);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowClearCacheModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const updateTimers = () => {
      setCacheStatus(getCacheStatus());
      try {
        const archive = getLocalDailyArchive();
        setDailyArchiveCount(Array.isArray(archive) ? archive.length : 0);
      } catch {
        setDailyArchiveCount(0);
      }
    };

    updateTimers();
    const interval = setInterval(updateTimers, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatCountdown = (totalSeconds) => {
    const safe = Math.max(0, totalSeconds || 0);
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleClearCache = () => {
    clearTelemetryCache();
    setShowClearCacheModal(false);
    setCacheStatus(getCacheStatus());
    showToast('Local browser cache cleared. Next reload will fetch the latest snapshot.', 'success');
  };

  const handleExportArchive = () => {
    try {
      const data = getLocalDailyArchive();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cmrl_daily_archive_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Daily archive exported as JSON.', 'success', 3000);
    } catch (e) {
      showToast(`Export failed: ${e.message}`, 'error');
    }
  };

  const cacheElapsedPct = cacheStatus.isFresh
    ? Math.max(
        0,
        Math.min(100, ((FIFTEEN_MINUTES_MS - cacheStatus.remainingMs) / FIFTEEN_MINUTES_MS) * 100)
      )
    : 100;

  return (
    <div className="space-y-5 sm:space-y-6 text-slate-900">
      {/* Back to Home Bar */}
      {(onBack || canInstallApp || isAppInstalled) && (
        <div className="flex items-center justify-between gap-2">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 active:scale-95 border border-slate-200/90 text-xs font-semibold text-slate-800 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
              <span>Back to Home</span>
            </button>
          ) : (
            <span />
          )}

          {canInstallApp ? (
            <button
              type="button"
              onClick={onInstallApp}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold shadow-sm transition-all"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          ) : isAppInstalled ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>PWA Installed</span>
            </span>
          ) : null}
        </div>
      )}

      {/* Floating Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 max-w-sm px-4 py-3 rounded-lg shadow-lg border text-xs font-medium flex items-center gap-2.5 ${
            toast.type === 'error'
              ? 'bg-rose-950 text-rose-50 border-rose-800'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          )}
          <span className="leading-snug">{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 text-white/60 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Mobile Settings Hero Card */}
      <section className="md:hidden relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1f44] via-[#0e3574] to-[#1256c8] p-5 text-white shadow-[0_14px_34px_rgba(14,52,112,0.26)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/15 blur-2xl" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300 uppercase tracking-wider">
              <span className={`w-1.5 h-1.5 rounded-full ${cacheStatus.isFresh ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {cacheStatus.isFresh ? 'Cache Active' : 'Sync Ready'}
            </span>
            <span className="text-[11px] font-semibold text-blue-100/90 tabular-nums">
              {cacheStatus.sizeKb} KB stored
            </span>
          </div>

          <div className="mt-3">
            <div className="text-[42px] font-extrabold leading-none tracking-tight text-white tabular-nums">
              {formatCountdown(cacheStatus.remainingSeconds)}
            </div>
            <p className="mt-1.5 text-xs font-medium text-blue-100/80">
              Next automatic 15-minute sync window
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-bold shadow-md shadow-emerald-950/25 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Checking...' : 'Check Update'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleExportArchive}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-blue-50 active:scale-95 text-slate-900 text-xs font-bold shadow-md shadow-blue-950/20 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-blue-600" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </section>

      {/* Mobile 2-Col Quick Stats */}
      <div className="grid grid-cols-2 gap-3 md:hidden">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
          <div className="text-[11px] font-semibold text-slate-500">Last Snapshot</div>
          <div className="mt-1.5 text-base font-bold text-slate-950 tabular-nums">
            {lastUpdated instanceof Date
              ? lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
              : (cacheStatus.formattedTime || '—')}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
            {lastUpdated instanceof Date
              ? `${Math.max(0, Math.floor((Date.now() - lastUpdated.getTime()) / 60000))}m ago`
              : 'Synced'}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
          <div className="text-[11px] font-semibold text-slate-500">Local Archive</div>
          <div className="mt-1.5 text-base font-bold text-slate-950 tabular-nums">
            {dailyArchiveCount} {dailyArchiveCount === 1 ? 'day' : 'days'}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
            {cacheStatus.centralSlot ? `Slot ${cacheStatus.centralSlot.slotNumber} (${cacheStatus.centralSlot.currentSlotName})` : 'Synchronized'}
          </div>
        </div>
      </div>

      {/* Desktop Header Strip */}
      <div className="hidden md:flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-base font-semibold text-slate-950 tracking-tight">
            Settings &amp; Cache Controls
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage local browser storage, offline archive exports, and 15-minute sync status
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                cacheStatus.isFresh ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            15-min refresh window
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white text-slate-600 border border-slate-200 font-medium tabular-nums">
            <Database className="w-3.5 h-3.5 text-slate-400" />
            {cacheStatus.sizeKb} KB stored
          </span>
        </div>
      </div>

      {/* Sync Status Banner (Desktop) */}
      <div className="hidden md:block">
        <SystemMessage
          variant="action"
          className="bg-slate-50/80 border-slate-200/90 shadow-2xs"
          cta={onRefresh ? {
            label: isRefreshing ? 'Checking...' : 'Check for Update',
            onClick: onRefresh
          } : undefined}
        >
          Automatic 15-Minute Updates: Transit &amp; parking snapshots refresh every 15 minutes (:00, :15, :30, :45) during operating hours. Next scheduled refresh in{' '}
          <strong className="text-slate-900 font-semibold tabular-nums">{formatCountdown(cacheStatus.remainingSeconds)}</strong>.
        </SystemMessage>
      </div>

      {/* 3-Column Summary Strip (Desktop) */}
      <div className="hidden md:grid bg-white rounded-xl border border-slate-200 shadow-2xs grid-cols-3 divide-x divide-slate-200">
        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">Sync Schedule</div>
          <div className="mt-1.5 flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                cacheStatus.isFresh ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            <span className="text-sm font-semibold text-slate-950">
              {cacheStatus.centralSlot ? `Slot ${cacheStatus.centralSlot.slotNumber} (${cacheStatus.centralSlot.currentSlotName})` : 'Synchronized'}
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            Next window in {formatCountdown(cacheStatus.remainingSeconds)}
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">Last Snapshot</div>
          <div className="mt-1.5 text-sm font-semibold text-slate-950 tabular-nums">
            {lastUpdated instanceof Date
              ? lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
              : (cacheStatus.formattedTime || '—')}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {lastUpdated instanceof Date
              ? `${Math.max(0, Math.floor((Date.now() - lastUpdated.getTime()) / 60000))}m ago`
              : 'Synced'}
          </div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-slate-500">Local Browser Archive</div>
          <div className="mt-1.5 text-sm font-semibold text-slate-950 tabular-nums">
            {dailyArchiveCount} {dailyArchiveCount === 1 ? 'snapshot' : 'snapshots'}
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            {cacheStatus.sizeKb} KB in browser storage
          </div>
        </div>
      </div>

      {/* Local Telemetry Cache & Archive */}
      <section className="bg-white rounded-2xl md:rounded-xl border border-slate-200/80 md:border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.04)] md:shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-semibold text-slate-950 flex items-center gap-2">
                <Database className="w-4 h-4 stroke-[1.75] text-blue-600 md:text-slate-500" />
                <span>Local Browser Cache</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Browser-level caching keeps page reloads instant and reduces unnecessary network usage
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
                cacheStatus.isFresh
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20'
                  : 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  cacheStatus.isFresh ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {cacheStatus.isFresh ? 'Active' : 'Stale'}
            </span>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-500 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                15-minute cache window
              </span>
              <span className="font-medium text-slate-800 tabular-nums">
                {cacheStatus.isFresh
                  ? `${formatCountdown(Math.ceil(cacheStatus.remainingMs / 1000))} remaining`
                  : 'Window elapsed'}
              </span>
            </div>
            <div className="w-full h-2 md:h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${
                  cacheStatus.isFresh ? 'bg-blue-600' : 'bg-amber-500'
                }`}
                style={{ width: `${cacheElapsedPct}%` }}
              />
            </div>
          </div>

          <div className="mt-4 rounded-xl md:rounded-lg border border-slate-200/80 divide-y divide-slate-100 text-xs">
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-medium text-slate-800">Initial Load</span>
              <span className="text-slate-500 text-right">
                Instant paint from local browser storage
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-medium text-slate-800">Reload Protection</span>
              <span className="text-slate-500 text-right">
                Serves cached snapshot within the 15-minute window
              </span>
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="font-medium text-slate-800">Automatic Refresh</span>
              <span className="text-slate-500 text-right">
                Silently fetches new snapshot once window expires
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="hidden md:flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportArchive}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5 stroke-[1.75] text-slate-500" />
              <span>Export Archive (JSON)</span>
            </button>

            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 stroke-[1.75] text-slate-500 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span>{isRefreshing ? 'Refreshing...' : 'Refresh View'}</span>
              </button>
            )}
          </div>

          <button
            onClick={() => setShowClearCacheModal(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-1.5 rounded-xl sm:rounded-lg border border-rose-200 sm:border-slate-200 bg-rose-50/70 sm:bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-rose-700 sm:text-slate-600 text-xs font-semibold sm:font-medium transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Purge Local Cache</span>
          </button>
        </div>
      </section>

      {/* Confirm Cache Purge Modal */}
      {showClearCacheModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowClearCacheModal(false)}
        >
          <div
            className="bg-white rounded-2xl sm:rounded-xl max-w-sm w-full shadow-2xl border border-slate-200 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-950">Purge Local Cache?</h3>
              <button
                onClick={() => setShowClearCacheModal(false)}
                aria-label="Close modal"
                className="p-1 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 text-xs text-slate-600 leading-relaxed">
              This removes cached telemetry snapshots from your browser storage. The next reload will fetch the latest snapshot automatically.
            </div>

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setShowClearCacheModal(false)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClearCache}
                className="px-4 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white transition-colors"
              >
                Purge Cache
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
