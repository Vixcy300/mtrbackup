import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Shield,
  ShieldCheck,
  Server,
  Activity,
  RefreshCw,
  Clock,
  Lock,
  Unlock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HardDrive,
  BarChart3,
  Layers,
  ArrowLeft,
  LogOut,
  Zap,
  Calendar,
  Users,
  Car,
  MessageSquare,
  Trash2,
  TrendingUp,
  Download,
  Search,
  Ticket
} from 'lucide-react';
import { SystemMessage } from '@/components/ui/system-message';

const ADMIN_STORAGE_KEY = 'cmrl_admin_auth_token';

const ENDPOINT_DEFS = [
  { key: 'allTicketCount', name: 'Tickets' },
  { key: 'hourlybaseddata', name: 'Hourly Curve' },
  { key: 'stationData', name: 'Stations' },
  { key: 'PHPDTreport', name: 'PHPDT' },
  { key: 'parkingTicketCount', name: 'Parking Count' },
  { key: 'parkingStationData', name: 'Parking Lots' },
  { key: 'parkingAvailability', name: 'Parking Live' }
];

const CROWD_BADGE_STYLES = {
  Space: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Normal: 'bg-blue-50 text-blue-700 border-blue-200',
  Busy: 'bg-amber-50 text-amber-800 border-amber-200',
  Packed: 'bg-rose-50 text-rose-700 border-rose-200'
};

function formatISTDateTime(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

async function decryptAdminPayload(envelope, secret) {
  if (!envelope?.encrypted) return envelope;
  const enc = new TextEncoder();
  const keyHash = await window.crypto.subtle.digest('SHA-256', enc.encode(secret));
  const cryptoKey = await window.crypto.subtle.importKey(
    'raw',
    keyHash,
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  );

  const iv = base64ToBytes(envelope.iv);
  const tag = base64ToBytes(envelope.tag);
  const ciphertext = base64ToBytes(envelope.ciphertext);
  const combined = new Uint8Array(ciphertext.length + tag.length);
  combined.set(ciphertext, 0);
  combined.set(tag, ciphertext.length);

  const decryptedBuf = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    combined
  );
  return JSON.parse(new TextDecoder().decode(decryptedBuf));
}

function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Number(totalSeconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function AdminDashboardView({ onNavigateBack }) {
  const [authToken, setAuthToken] = useState(() => sessionStorage.getItem(ADMIN_STORAGE_KEY) || '');
  const [isVerified, setIsVerified] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncTargetDate, setSyncTargetDate] = useState('today');
  const [manualToast, setManualToast] = useState(null);
  const [logFilter, setLogFilter] = useState('all');
  const [stationSearch, setStationSearch] = useState('');
  const [showAllStations, setShowAllStations] = useState(false);
  const [deletingReportId, setDeletingReportId] = useState(null);
  const [cooldownRemainingSec, setCooldownRemainingSec] = useState(0);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Admin Operations — Chennai Metro Info';

    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content') || '';
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, []);

  const fetchMetrics = useCallback(async (tokenToUse, { silent = false } = {}) => {
    if (!tokenToUse) return false;
    if (!silent) setLoading(true);
    setAuthError('');

    try {
      const res = await fetch('/api/admin/metrics', {
        headers: {
          Authorization: `Bearer ${tokenToUse}`
        }
      });

      if (res.status === 401) {
        sessionStorage.removeItem(ADMIN_STORAGE_KEY);
        setAuthToken('');
        setIsVerified(false);
        setMetrics(null);
        setAuthError('Invalid or expired administrator passkey.');
        return false;
      }

      if (!res.ok) {
        const errPayload = await res.json().catch(() => ({}));
        throw new Error(errPayload.error || `Server returned HTTP ${res.status}`);
      }

      const rawPayload = await res.json();
      const data = rawPayload?.encrypted
        ? await decryptAdminPayload(rawPayload, tokenToUse)
        : rawPayload;
      setMetrics(data);
      setIsVerified(true);
      setCooldownRemainingSec(data?.syncOperations?.manualSync?.remainingSeconds || 0);
      return true;
    } catch (err) {
      console.error('[Admin Panel] Failed to load metrics:', err.message);
      setAuthError(`Connection error: ${err.message}`);
      return false;
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authToken) return;

    fetchMetrics(authToken, { silent: false });
    const interval = setInterval(() => {
      fetchMetrics(authToken, { silent: true });
    }, 15000);

    return () => clearInterval(interval);
  }, [authToken, fetchMetrics]);

  useEffect(() => {
    if (cooldownRemainingSec <= 0) return;

    const timer = setInterval(() => {
      setCooldownRemainingSec(prev => {
        if (prev <= 1) {
          if (authToken && isVerified) {
            fetchMetrics(authToken, { silent: true });
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldownRemainingSec, authToken, isVerified, fetchMetrics]);

  const handleLogin = (e) => {
    e.preventDefault();
    const cleanKey = passInput.trim();
    if (!cleanKey) return;
    sessionStorage.setItem(ADMIN_STORAGE_KEY, cleanKey);
    setAuthToken(cleanKey);
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
    setAuthToken('');
    setIsVerified(false);
    setMetrics(null);
    setPassInput('');
    setAuthError('');
    setManualToast(null);
  };

  const handleTriggerManualSync = async (targetOverride) => {
    if (syncing) return;
    const target = targetOverride || syncTargetDate;
    setSyncing(true);
    setManualToast(null);

    try {
      const res = await fetch(`/api/manual-sync?date=${encodeURIComponent(target)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`
        }
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 429) {
        if (data.remainingSeconds) {
          setCooldownRemainingSec(data.remainingSeconds);
        }
        setManualToast({
          type: 'warning',
          text: data.error || 'Server-side cooldown active.'
        });
      } else if (!res.ok) {
        setManualToast({
          type: 'error',
          text: data.error || 'Manual synchronization failed.'
        });
      } else if (data.skipped) {
        setCooldownRemainingSec(300);
        setManualToast({
          type: 'warning',
          text: data.message || `Sync skipped (${data.reason || 'no new data'}).`
        });
        fetchMetrics(authToken, { silent: true });
      } else {
        setCooldownRemainingSec(300);
        setManualToast({
          type: 'success',
          text: `Manual sync succeeded for ${data.date}! Processed ${(data.total_tickets ?? 0).toLocaleString('en-IN')} passenger rides.`
        });
        fetchMetrics(authToken, { silent: true });
      }
    } catch (err) {
      setManualToast({
        type: 'error',
        text: `Request failed: ${err.message}`
      });
    } finally {
      setSyncing(false);
    }
  };

  const handleDeleteCrowdReport = async (reportId) => {
    if (!reportId || deletingReportId) return;
    setDeletingReportId(reportId);
    try {
      const res = await fetch(`/api/admin/metrics?id=${encodeURIComponent(reportId)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `HTTP ${res.status}`);
      }
      setManualToast({
        type: 'success',
        text: `Removed crowd report #${reportId}.`
      });
      fetchMetrics(authToken, { silent: true });
    } catch (err) {
      setManualToast({
        type: 'error',
        text: `Failed to delete crowd report: ${err.message}`
      });
    } finally {
      setDeletingReportId(null);
    }
  };

  const handleExportLogs = () => {
    if (!metrics) return;
    const blob = new Blob([JSON.stringify(metrics, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cmrl_admin_telemetry_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredLogs = useMemo(() => {
    const logs = metrics?.syncOperations?.recentLogs || [];
    if (logFilter === 'all') return logs;
    return logs.filter(l => l.trigger_type === logFilter);
  }, [metrics, logFilter]);

  const filteredStations = useMemo(() => {
    const list = metrics?.stationVelocity || [];
    const q = stationSearch.trim().toLowerCase();
    const matched = q
      ? list.filter(s => s.stationName.toLowerCase().includes(q))
      : list;
    return showAllStations || q ? matched : matched.slice(0, 10);
  }, [metrics, stationSearch, showAllStations]);

  const isLockActive = cooldownRemainingSec > 0;
  const healthLevel = metrics?.systemHealth?.level || 'standby';
  const healthDotColor =
    healthLevel === 'healthy'
      ? 'bg-emerald-500'
      : healthLevel === 'degraded'
        ? 'bg-amber-500'
        : healthLevel === 'error'
          ? 'bg-rose-500'
          : 'bg-slate-400';

  if (!isVerified) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto border border-blue-100">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              CMRL Transit Operations
            </h1>
            <p className="text-sm text-slate-500">
              Protected Infrastructure &amp; Telemetry Administration
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-passkey-input"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5"
              >
                Admin Passkey
              </label>
              <div className="relative">
                <input
                  id="admin-passkey-input"
                  type="password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Enter administrator passkey..."
                  className="w-full pl-3.5 pr-10 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  autoFocus
                />
                <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
              </div>
            </div>

            {authError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Unlock Admin Operations'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <a
              href="/"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onNavigateBack) {
                  e.preventDefault();
                  onNavigateBack();
                }
              }}
              className="inline-flex items-center gap-1.5 font-medium hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Portal</span>
            </a>
            <span className="inline-flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Server Role Enforced
            </span>
          </div>
        </div>
      </div>
    );
  }

  const pulse = metrics?.transitPulse || {};
  const syncOps = metrics?.syncOperations || {};
  const tables = metrics?.storage?.tables || {};
  const storageMB = metrics?.storage?.totalStorageMB ?? 0;
  const freeTierLimitMB = metrics?.storage?.freeTierLimitMB ?? 500;
  const storageUsagePct = metrics?.storage?.storageUsagePct ?? 0;
  const daysUntilLimit = metrics?.storage?.daysUntilLimit;
  const recentSnapshots = syncOps.recentSnapshots || [];
  const recentCrowd = metrics?.crowdReports?.recent || [];
  const crowdDist = metrics?.crowdReports?.distribution || {};
  const ticketChannels = metrics?.ticketChannels || [];
  const crowdedLots = metrics?.crowdedLots || [];
  const tsCov = metrics?.timeSeriesCoverage || {};

  const paceDiffPct = pulse.yesterdayTotal > 0
    ? +(((pulse.todayTotal - pulse.yesterdayTotal) / pulse.yesterdayTotal) * 100).toFixed(1)
    : null;
  const ncmcSharePct = pulse.todayTotal > 0 ? +((pulse.todayNcmc / pulse.todayTotal) * 100).toFixed(1) : 0;
  const qrSharePct = pulse.todayTotal > 0 ? +((pulse.todayQr / pulse.todayTotal) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6 pb-16 font-sans text-slate-900">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200/80">
              Internal Operations
            </span>
            {metrics?.e2eEncrypted && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>AES-256-GCM E2E</span>
              </span>
            )}
            <span className="text-xs font-medium text-slate-500">
              /admin · Checked {metrics?.timestamp ? formatISTDateTime(metrics.timestamp) : '—'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight mt-1.5">
            Chennai Metro Operations Console
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            All-time API request telemetry, live ridership &amp; ticketing channels, parking bottlenecks, and cron diagnostics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && onNavigateBack) {
                e.preventDefault();
                onNavigateBack();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Portal</span>
          </a>
          <button
            onClick={handleExportLogs}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            onClick={() => fetchMetrics(authToken, { silent: false })}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-2xs transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {metrics?.diagnostics?.syncLogsError && (
        <SystemMessage variant="warning" fill>
          Audit Log Table Notice: {metrics.diagnostics.syncLogsError}. Ensure <code>cmrl_sync_logs</code> is created from <code>supabase_schema.sql</code>.
        </SystemMessage>
      )}

      {manualToast && (
        <SystemMessage
          variant={manualToast.type === 'error' ? 'error' : (manualToast.type === 'warning' ? 'warning' : 'action')}
          className="shadow-2xs"
        >
          {manualToast.text}
        </SystemMessage>
      )}

      {/* =====================================================================
          ROW 1: API REQUEST ANALYTICS & PIPELINE THROUGHPUT (ALL-TIME + 24H)
         ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Upstream API Requests</span>
            <Server className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-950 tabular-nums">
            {(syncOps.totalApiRequests ?? 0).toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            Today: <strong>{syncOps.todayApiRequests ?? 0}</strong> · Last 24h: <strong>{syncOps.last24hApiRequests ?? 0}</strong>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Total Sync Runs &amp; Success Rate</span>
            <span className={`w-2.5 h-2.5 rounded-full ${healthDotColor}`} />
          </div>
          <div className="text-2xl font-bold text-slate-950 tabular-nums">
            {(syncOps.totalLogged ?? 0).toLocaleString('en-IN')} runs · {syncOps.apiSuccessRatePct ?? 100}%
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            {syncOps.totalApiSuccesses ?? 0} OK / {syncOps.totalApiFailures ?? 0} Failed calls
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Sync Compute &amp; Latency</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-slate-950 tabular-nums">
            {syncOps.avgDurationMs ? `${(syncOps.avgDurationMs / 1000).toFixed(2)}s avg` : '—'}
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            Min {(syncOps.minDurationMs ?? 0)}ms · P95 {(syncOps.p95DurationMs ?? 0)}ms · Max {(syncOps.maxDurationMs ?? 0)}ms
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Run Breakdown &amp; Compute Time</span>
            <Zap className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-950 tabular-nums">
            {syncOps.totalComputeSeconds ?? 0}s total
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            {syncOps.triggerCounts?.fifteen_min ?? 0} Cron · {syncOps.triggerCounts?.manual ?? 0} Manual · {syncOps.triggerCounts?.dayclose ?? 0} Dayclose
          </div>
        </div>
      </div>

      {/* =====================================================================
          ROW 2: LIVE TRANSIT PULSE KPIs
         ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Today&apos;s Ridership ({pulse.todayDate || '—'})</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-xl font-bold text-slate-950 tabular-nums">
            {(pulse.todayTotal ?? 0).toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            Yesterday: {(pulse.yesterdayTotal ?? 0).toLocaleString('en-IN')}
            {paceDiffPct !== null && (
              <span className={`ml-1.5 font-semibold ${paceDiffPct >= 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                ({paceDiffPct >= 0 ? '+' : ''}{paceDiffPct}%)
              </span>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Peak Hour Today</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-slate-950 tabular-nums">
            {pulse.peakHourCount ? pulse.peakHourCount.toLocaleString('en-IN') : '—'}
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            {pulse.peakHourLabel} · Avg {(pulse.avgHourlyRiders ?? 0).toLocaleString('en-IN')}/hr ({pulse.activeHoursCount ?? 0} hrs)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Ticketing Mix (Today)</span>
            <Ticket className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-xl font-bold text-slate-950 tabular-nums">
            {ncmcSharePct}% NCMC · {qrSharePct}% QR
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            ONDC: {(pulse.todayOndc ?? 0).toLocaleString('en-IN')} · {ticketChannels.length} active channels
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Live Parking Occupancy</span>
            <Car className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold text-slate-950 tabular-nums">
            {(pulse.parkingOccupied ?? 0).toLocaleString('en-IN')} / {(pulse.parkingTotalCap ?? 0).toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-600 tabular-nums">
            {(pulse.parkingAvailable ?? 0).toLocaleString('en-IN')} free · {pulse.parkingByClass?.nearFullLotsCount ?? 0} lots ≥90% full ({pulse.parkingByClass?.fullLotsCount ?? 0} full)
          </div>
        </div>
      </div>

      {/* =====================================================================
          ROW 3: TICKETING CHANNEL BREAKDOWN + PARKING BOTTLENECKS
         ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: All Active Ticketing Channels */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
              <Ticket className="w-4 h-4 text-blue-600" />
              <span>Ticketing Channel Breakdown (Today)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live distribution across all active AFC &amp; digital QR channels ({(pulse.todayTotal ?? 0).toLocaleString('en-IN')} total rides).
            </p>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto custom-scrollbar pr-1">
            {ticketChannels.length > 0 ? (
              ticketChannels.map((ch) => (
                <div key={ch.key} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800">{ch.label}</span>
                    <span className="font-semibold text-slate-950 tabular-nums">
                      {ch.count.toLocaleString('en-IN')} ({ch.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${Math.min(100, Math.max(1.5, ch.pct))}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-500">
                No ticketing breakdown available yet for today.
              </div>
            )}
          </div>
        </div>

        {/* Right: Parking Vehicle Breakdown & Crowded Lots */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
                <Car className="w-4 h-4 text-amber-600" />
                <span>Parking Capacity &amp; High-Occupancy Lots</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {(pulse.parkingCheckins ?? 0).toLocaleString('en-IN')} vehicle check-ins today across {pulse.parkingLotsCount ?? 0} lots.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs tabular-nums">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                2W Free: {(pulse.parkingByClass?.twoWAvail ?? 0).toLocaleString('en-IN')} / {(pulse.parkingByClass?.twoWCap ?? 0).toLocaleString('en-IN')}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold">
                4W Free: {(pulse.parkingByClass?.fourWAvail ?? 0).toLocaleString('en-IN')} / {(pulse.parkingByClass?.fourWCap ?? 0).toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs sm:text-[13px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold text-xs">
                <tr>
                  <th className="px-4 py-2.5">Station / Lot</th>
                  <th className="px-4 py-2.5 text-right">Occupied / Cap</th>
                  <th className="px-4 py-2.5 text-right">2W Free</th>
                  <th className="px-4 py-2.5 text-right">4W Free</th>
                  <th className="px-4 py-2.5 text-right">Occupancy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {crowdedLots.length > 0 ? (
                  crowdedLots.map((lot, idx) => (
                    <tr key={`${lot.lotName}-${idx}`} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2.5">
                        <div className="font-medium text-slate-900">{lot.stationName}</div>
                        <div className="text-xs text-slate-500">{lot.lotName}</div>
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-700 tabular-nums">
                        {lot.occ.toLocaleString('en-IN')} / {lot.cap.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-700 tabular-nums">
                        {lot.twoWAvail.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-700 tabular-nums">
                        {lot.fourWAvail.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-2.5 text-right tabular-nums">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          lot.pct >= 95
                            ? 'bg-rose-50 text-rose-700'
                            : lot.pct >= 80
                              ? 'bg-amber-50 text-amber-800'
                              : 'bg-emerald-50 text-emerald-700'
                        }`}>
                          {lot.pct}%
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-4 py-8 text-center text-slate-500">
                      No parking availability snapshot recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* =====================================================================
          ROW 4: LIVE 15-MIN STATION VELOCITY + CROWD REPORT MODERATION
         ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <span>Live 15-Minute Station Velocity</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time passenger entry rate across {metrics?.stationVelocity?.length ?? 0} stations ({tsCov.totalRows?.toLocaleString('en-IN') ?? 0} historical points).
              </p>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={stationSearch}
                onChange={(e) => setStationSearch(e.target.value)}
                placeholder="Filter station..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs sm:text-[13px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold text-xs">
                <tr>
                  <th className="px-4 py-2.5">Station</th>
                  <th className="px-4 py-2.5 text-right">Today Total</th>
                  <th className="px-4 py-2.5 text-right">15m Delta</th>
                  <th className="px-4 py-2.5 text-right">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStations.length > 0 ? (
                  filteredStations.map((st) => (
                    <tr key={st.stationKey} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2.5 font-medium text-slate-900">{st.stationName}</td>
                      <td className="px-4 py-2.5 text-right text-slate-700 tabular-nums">
                        {st.currentCount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-blue-700 tabular-nums">
                        +{st.slotDelta.toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-2.5 text-right text-slate-600 tabular-nums">
                        {st.ratePerMin}/min ({st.hourlyRate.toLocaleString('en-IN')}/hr)
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center text-slate-500">
                      No station delta telemetry available yet for today.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {(metrics?.stationVelocity?.length || 0) > 10 && !stationSearch && (
            <button
              type="button"
              onClick={() => setShowAllStations(v => !v)}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              {showAllStations
                ? 'Show top 10 busiest stations'
                : `Show all ${metrics.stationVelocity.length} stations`}
            </button>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
          <div>
            <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <span>Commuter Crowd Reports ({metrics?.crowdReports?.totalCount ?? 0})</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Recent ground-truth submissions. Remove spam or false reports directly.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center">
            {['Space', 'Normal', 'Busy', 'Packed'].map(level => (
              <div key={level} className={`p-2 rounded-lg border text-xs font-semibold ${CROWD_BADGE_STYLES[level]}`}>
                <div>{level}</div>
                <div className="text-sm font-bold tabular-nums">{crowdDist[level] ?? 0}</div>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl max-h-[380px] overflow-y-auto custom-scrollbar">
            {recentCrowd.length > 0 ? (
              recentCrowd.map((rep) => (
                <div key={rep.id} className="px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/70">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-slate-900 truncate">
                        {rep.station_name}
                      </span>
                      <span className={`px-2 py-0.5 rounded border text-xs font-semibold ${CROWD_BADGE_STYLES[rep.crowd_level] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                        {rep.crowd_level}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      Platform {rep.platform_number} · {formatISTDateTime(rep.created_at)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteCrowdReport(rep.id)}
                    disabled={deletingReportId === rep.id}
                    title="Delete report"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors disabled:opacity-40 flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-xs text-slate-500">
                No commuter crowd reports submitted yet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================================
          ROW 5: MANUAL SYNC CONTROL & SERVER-SIDE COOLDOWN
         ===================================================================== */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Centralized Manual Telemetry Synchronization</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Force an immediate live telemetry fetch across all 7 CMRL endpoints and upsert into Supabase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
              {['today', 'yesterday'].map(target => (
                <button
                  key={target}
                  type="button"
                  onClick={() => setSyncTargetDate(target)}
                  className={`px-3 py-1 rounded-md capitalize transition-all ${
                    syncTargetDate === target
                      ? 'bg-white text-slate-950 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {target}
                </button>
              ))}
            </div>

            {isLockActive ? (
              <span className="text-xs font-semibold px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg inline-flex items-center gap-1.5 tabular-nums">
                <Lock className="w-3.5 h-3.5" />
                Cooldown: {formatCountdown(cooldownRemainingSec)}
              </span>
            ) : (
              <span className="text-xs font-semibold px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg inline-flex items-center gap-1.5">
                <Unlock className="w-3.5 h-3.5" />
                Ready to Trigger
              </span>
            )}

            <button
              onClick={() => handleTriggerManualSync()}
              disabled={syncing || isLockActive}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition-all shadow-2xs disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Synchronizing...' : `Sync ${syncTargetDate === 'yesterday' ? 'Yesterday' : 'Today'} Now`}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Server-side 5-minute shared cooldown prevents flooding CMRL upstream servers.</span>
          {syncOps.manualSync?.lastManualAt && (
            <span className="tabular-nums">
              Last manual trigger: {formatISTDateTime(syncOps.manualSync.lastManualAt)} IST
            </span>
          )}
        </div>
      </div>

      {/* =====================================================================
          ROW 6: MULTI-DAY ARCHIVE & DAYCLOSE VERIFICATION
         ===================================================================== */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-4">
        <div>
          <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>Multi-Day Snapshot &amp; Dayclose Verification</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Recent {recentSnapshots.length} service days in <code>cmrl_daily_snapshots</code> with ticketing split and day-over-day trend.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs sm:text-[13px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold text-xs">
              <tr>
                <th className="px-4 py-3">Service Date</th>
                <th className="px-4 py-3 text-right">Total Riders</th>
                <th className="px-4 py-3 text-right">Day Change</th>
                <th className="px-4 py-3 text-right">NCMC / QR</th>
                <th className="px-4 py-3">Finalization</th>
                <th className="px-4 py-3">Last Updated (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentSnapshots.length > 0 ? (
                recentSnapshots.map(snap => (
                  <tr key={snap.date} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 font-semibold text-slate-900 tabular-nums">{snap.date}</td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-950 tabular-nums">
                      {(snap.total_tickets ?? 0).toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {snap.deltaPct !== null ? (
                        <span className={`font-semibold ${snap.deltaPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {snap.deltaPct >= 0 ? '+' : ''}{snap.deltaPct}%
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-slate-600 tabular-nums">
                      {snap.ncmcPct}% / {snap.qrPct}%
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                        snap.updated_slot === 'dayclose'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {snap.updated_slot || 'live'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 tabular-nums">{formatISTDateTime(snap.updated_at)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center text-slate-500">
                    No daily snapshots stored yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =====================================================================
          ROW 7: UPSTREAM ENDPOINTS (ALL-TIME) + SYNC AUDIT LOG
         ===================================================================== */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Upstream Endpoints &amp; Sync Execution Trail</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Showing latest {syncOps.recentWindowCount ?? 0} of {syncOps.totalLogged ?? 0} total sync runs ({syncOps.totalApiRequests ?? 0} total API calls).
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold self-start sm:self-auto">
            {['all', 'fifteen_min', 'manual', 'dayclose'].map(tab => (
              <button
                key={tab}
                onClick={() => setLogFilter(tab)}
                className={`px-3 py-1 rounded-md transition-all ${
                  logFilter === tab ? 'bg-white text-slate-950 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'all' ? 'All Logs' : (tab === 'fifteen_min' ? '15-Min' : (tab === 'manual' ? 'Manual' : 'Dayclose'))}
              </button>
            ))}
          </div>
        </div>

        {/* 7 Upstream Endpoints (All-Time Stats) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {ENDPOINT_DEFS.map(ep => {
            const stats = metrics?.endpointHealth?.[ep.key] || { ok: 0, failed: 0 };
            const total = stats.ok + stats.failed;
            const statusLabel =
              total === 0 ? 'No Data' : stats.failed === 0 ? 'Online' : stats.ok > 0 ? 'Degraded' : 'Offline';
            const textColor =
              total === 0 ? 'text-slate-600' : stats.failed === 0 ? 'text-emerald-700' : stats.ok > 0 ? 'text-amber-700' : 'text-rose-700';
            const dotColor =
              total === 0 ? 'bg-slate-400' : stats.failed === 0 ? 'bg-emerald-500' : stats.ok > 0 ? 'bg-amber-500' : 'bg-rose-500';

            return (
              <div key={ep.key} className="p-3 bg-slate-50/80 border border-slate-200/90 rounded-xl text-center space-y-1">
                <span className="text-xs font-semibold text-slate-700 block truncate">{ep.name}</span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${textColor}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                  {statusLabel}
                </span>
                <span className="block text-xs text-slate-500 tabular-nums">
                  {total > 0 ? `${stats.ok}/${total} OK` : '0 calls'}
                </span>
              </div>
            );
          })}
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs sm:text-[13px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold text-xs">
              <tr>
                <th className="px-4 py-3">Date &amp; Time (IST)</th>
                <th className="px-4 py-3">Trigger / Slot</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Upstream APIs</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Target Date</th>
                <th className="px-4 py-3 text-right">Riders Logged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.length > 0 ? (
                filteredLogs.map(log => {
                  const isSuccess = log.status === 'success';
                  const upstreamEntries = log.upstream_calls && typeof log.upstream_calls === 'object'
                    ? Object.entries(log.upstream_calls)
                    : [];
                  const okCount = upstreamEntries.filter(([, ok]) => ok).length;
                  const failedNames = upstreamEntries.filter(([, ok]) => !ok).map(([name]) => name);

                  return (
                    <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap tabular-nums">
                        {formatISTDateTime(log.created_at)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                          log.trigger_type === 'fifteen_min'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : (log.trigger_type === 'manual'
                                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                : 'bg-purple-50 text-purple-700 border border-purple-200')
                        }`}>
                          {log.trigger_type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className={`inline-flex items-center gap-1.5 font-semibold ${
                          isSuccess ? 'text-emerald-700' : 'text-rose-700'
                        }`}>
                          {isSuccess ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                          )}
                          <span>{log.http_status || (isSuccess ? 200 : 500)} {log.status}</span>
                        </div>
                        {log.error_message && (
                          <div className="text-xs text-rose-600 mt-1 max-w-xs">
                            {log.error_message}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {upstreamEntries.length > 0 ? (
                          <div>
                            <span className={`px-2 py-0.5 rounded text-xs font-semibold tabular-nums ${
                              okCount === upstreamEntries.length
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-800'
                            }`}>
                              {okCount}/{upstreamEntries.length} OK
                            </span>
                            {failedNames.length > 0 && (
                              <div className="text-xs text-rose-600 mt-1">
                                Failed: {failedNames.join(', ')}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap tabular-nums">
                        {log.duration_ms ? `${log.duration_ms.toLocaleString('en-IN')} ms` : '—'}
                      </td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap tabular-nums">
                        {log.date_target}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-950 tabular-nums whitespace-nowrap">
                        {log.total_tickets ? log.total_tickets.toLocaleString('en-IN') : '—'}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center text-slate-500">
                    No execution logs matching filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =====================================================================
          ROW 8: SUPABASE STORAGE & CAPACITY FORECAST
         ===================================================================== */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-950 flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-blue-600" />
              <span>Supabase Database Storage &amp; Time-Series Coverage</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Time-series coverage: {tsCov.earliestTs ? formatISTDateTime(tsCov.earliestTs) : '—'} to {tsCov.latestTs ? formatISTDateTime(tsCov.latestTs) : '—'}.
            </p>
          </div>
          <div className="self-start sm:self-auto">
            <span className="inline-flex items-center text-xs font-semibold px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg tabular-nums">
              {typeof daysUntilLimit === 'number' ? daysUntilLimit.toLocaleString('en-IN') : '—'} Days Remaining
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
            <span>Current Storage: <strong className="text-slate-950">{storageMB} MB</strong></span>
            <span>Free Tier Limit: <strong className="text-slate-950">{freeTierLimitMB} MB</strong></span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(1, storageUsagePct))}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 tabular-nums">
            <span>Estimated Daily Growth: ~{metrics?.storage?.dailyGrowthKB ?? 225} KB/day</span>
            <span>Utilization: {storageUsagePct}% of capacity</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50/80 border border-slate-200/90 rounded-xl space-y-1">
            <div className="text-xs font-semibold text-slate-900">Daily Snapshots</div>
            <div className="text-sm font-semibold text-slate-950 tabular-nums">
              {(tables.cmrl_daily_snapshots?.rows ?? 0).toLocaleString('en-IN')} rows · {tables.cmrl_daily_snapshots?.sizeMB ?? 0} MB
            </div>
            <div className="text-xs text-slate-500">cmrl_daily_snapshots</div>
          </div>

          <div className="p-4 bg-slate-50/80 border border-slate-200/90 rounded-xl space-y-1">
            <div className="text-xs font-semibold text-slate-900">Station Time-Series</div>
            <div className="text-sm font-semibold text-slate-950 tabular-nums">
              {(tables.cmrl_station_snapshots?.rows ?? 0).toLocaleString('en-IN')} rows · {tables.cmrl_station_snapshots?.sizeMB ?? 0} MB
            </div>
            <div className="text-xs text-slate-500">cmrl_station_snapshots</div>
          </div>

          <div className="p-4 bg-slate-50/80 border border-slate-200/90 rounded-xl space-y-1">
            <div className="text-xs font-semibold text-slate-900">Crowd Reports</div>
            <div className="text-sm font-semibold text-slate-950 tabular-nums">
              {(tables.cmrl_crowd_reports?.rows ?? 0).toLocaleString('en-IN')} rows · {tables.cmrl_crowd_reports?.sizeMB ?? 0} MB
            </div>
            <div className="text-xs text-slate-500">cmrl_crowd_reports</div>
          </div>

          <div className="p-4 bg-slate-50/80 border border-slate-200/90 rounded-xl space-y-1">
            <div className="text-xs font-semibold text-slate-900">Sync Audit Logs</div>
            <div className="text-sm font-semibold text-slate-950 tabular-nums">
              {(tables.cmrl_sync_logs?.rows ?? 0).toLocaleString('en-IN')} rows · {tables.cmrl_sync_logs?.sizeMB ?? 0} MB
            </div>
            <div className="text-xs text-slate-500">cmrl_sync_logs</div>
          </div>
        </div>

        <div className="p-4 bg-blue-50/60 border border-blue-100 rounded-xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="font-semibold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-600" />
            <span>Projected Growth</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-slate-700 tabular-nums">
            <span>+30 Days: <strong className="text-slate-950">~{metrics?.storage?.forecast?.days30MB ?? 0} MB</strong></span>
            <span>+90 Days: <strong className="text-slate-950">~{metrics?.storage?.forecast?.days90MB ?? 0} MB</strong></span>
            <span>+365 Days: <strong className="text-slate-950">~{metrics?.storage?.forecast?.days365MB ?? 0} MB</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
