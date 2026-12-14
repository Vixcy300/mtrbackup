import React from 'react';
import {
  Users,
  TrendingUp,
  Building2,
  Car,
  Database,
  MapPin,
  TrainFront,
  RefreshCw,
  CheckCircle2,
  Settings as SettingsIcon
} from 'lucide-react';
import LiveBadge from './LiveBadge';

const TABS = [
  { id: 'flow', label: 'Passenger Flow', shortLabel: 'Flow', icon: Users },
  { id: 'trains', label: 'Live Trains', shortLabel: 'Trains', icon: TrainFront },
  { id: 'phpdt', label: 'PHPDT Traffic', shortLabel: 'PHPDT', icon: TrendingUp },
  { id: 'parking', label: 'Live Parking', shortLabel: 'Parking', icon: Car },
  { id: 'map', label: 'Metro Map', shortLabel: 'Map', icon: MapPin },
  { id: 'stations', label: 'Station Info', shortLabel: 'Stations', icon: Building2 },
  { id: 'history', label: 'Multi-Day Archive', shortLabel: 'Archive', icon: Database }
];

export default function Header({
  activeTab,
  setActiveTab,
  dateIndex,
  setDateIndex,
  lastUpdated,
  onRefresh,
  isRefreshing,
  refreshToast,
  onPrefetchTab
}) {
  return (
    <>
      {/* =====================================================================
          MOBILE FLOATING HEADER CARD (Inspired by mobile-first transit UI)
         ===================================================================== */}
      <header className="md:hidden sticky top-0 z-40 px-3 pt-2.5 pb-1 select-none pointer-events-none">
        <div className="pointer-events-auto relative rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-[0_6px_24px_rgba(15,23,42,0.07)] px-3.5 py-2.5">
          {/* Refresh Toast Notification */}
          {refreshToast && (
            <div className="absolute right-3 -bottom-9 z-50 pointer-events-none whitespace-nowrap px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-medium shadow-lg flex items-center gap-1.5 animate-in fade-in duration-150">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span>{refreshToast}</span>
            </div>
          )}

          {/* Top Brand + Live Pill + Quick Actions */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('flow')}
              className="flex items-center gap-2.5 min-w-0 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-blue-600/25">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path
                    d="M6 22L10 10L16 18L22 10L26 22"
                    stroke="white"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="min-w-0 leading-tight">
                <p className="text-[11px] font-bold text-blue-600 tracking-tight truncate">
                  Chennai Metro
                </p>
                <h1 className="text-[15px] font-bold text-slate-950 tracking-tight truncate">
                  Traffic Monitor
                </h1>
              </div>
            </button>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>15m Live</span>
              </span>

              <button
                onClick={onRefresh}
                disabled={isRefreshing}
                title="Refresh Telemetry Feed"
                className="w-8 h-8 flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all border border-slate-200/80 bg-slate-50/80 active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                onPointerDown={() => onPrefetchTab?.('settings')}
                onMouseEnter={() => onPrefetchTab?.('settings')}
                title="Settings & Telemetry Controls"
                className={`w-8 h-8 flex items-center justify-center rounded-xl border transition-all active:scale-95 ${
                  activeTab === 'settings'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-slate-200/80 bg-slate-50/80'
                }`}
              >
                <SettingsIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Mobile Day Switcher Strip (only shown on Flow tab) */}
          {activeTab === 'flow' && (
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="grid grid-cols-2 w-full bg-slate-100/90 p-0.5 rounded-xl border border-slate-200/70 text-xs">
                <button
                  onClick={() => setDateIndex(0)}
                  className={`py-1.5 rounded-[10px] font-semibold transition-all ${
                    dateIndex === 0
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Today (Live)
                </button>
                <button
                  onClick={() => setDateIndex(1)}
                  className={`py-1.5 rounded-[10px] font-semibold transition-all ${
                    dateIndex === 1
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Yesterday
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* =====================================================================
          DESKTOP & TABLET HEADER (Preserved clean desktop layout)
         ===================================================================== */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/98 backdrop-blur-md border-b border-slate-200 select-none">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Brand Logo & Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-blue-500/25">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path
                    d="M6 22L10 10L16 18L22 10L26 22"
                    stroke="white"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="flex items-center gap-2 min-w-0">
                <h1 className="text-[15px] font-bold text-slate-950 truncate tracking-tight">
                  Chennai Metro Rail
                </h1>
                <span className="text-slate-300 font-light">/</span>
                <span className="text-xs font-medium text-slate-500 truncate">
                  Ridership &amp; Telemetry
                </span>
              </div>
            </div>

            {/* Desktop & Tablet Right Controls */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Day Switcher (only shown on Flow tab) */}
              {activeTab === 'flow' && (
                <>
                  <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/90 text-xs">
                    <button
                      onClick={() => setDateIndex(0)}
                      className={`px-3 py-1 rounded-md font-medium transition-colors ${
                        dateIndex === 0
                          ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Today
                    </button>
                    <button
                      onClick={() => setDateIndex(1)}
                      className={`px-3 py-1 rounded-md font-medium transition-colors ${
                        dateIndex === 1
                          ? 'bg-white text-slate-950 shadow-2xs font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Yesterday
                    </button>
                  </div>

                  <div className="h-4 w-px bg-slate-200" />
                </>
              )}

              <LiveBadge
                lastUpdated={lastUpdated}
                onRefresh={onRefresh}
                isRefreshing={isRefreshing}
                refreshToast={refreshToast}
              />

              {/* Settings Quick Icon */}
              <button
                onClick={() => setActiveTab('settings')}
                onPointerDown={() => onPrefetchTab?.('settings')}
                onMouseEnter={() => onPrefetchTab?.('settings')}
                title="Settings & Telemetry Controls"
                className={`p-2 rounded-lg border transition-all active:scale-95 ${
                  activeTab === 'settings'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 border-slate-200/80 bg-white'
                }`}
              >
                <SettingsIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Desktop & Tablet Underline Navigation */}
          <nav
            aria-label="Dashboard sections"
            className="flex items-center gap-5 -mb-px overflow-x-auto custom-scrollbar"
          >
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  onPointerDown={() => onPrefetchTab?.(tab.id)}
                  onMouseEnter={() => onPrefetchTab?.(tab.id)}
                  onFocus={() => onPrefetchTab?.(tab.id)}
                  className={`inline-flex items-center gap-1.5 py-2.5 text-[13px] font-medium border-b-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-slate-900 text-slate-950 font-semibold'
                      : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 stroke-[1.75] ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* =====================================================================
          MOBILE FLOATING PILL BOTTOM NAVIGATION DOCK
         ===================================================================== */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0.75rem))] pointer-events-none select-none"
      >
        <div className="pointer-events-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.14)] p-1.5">
          <div className="grid grid-cols-7 gap-0.5">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  onPointerDown={() => onPrefetchTab?.(tab.id)}
                  onMouseEnter={() => onPrefetchTab?.(tab.id)}
                  onTouchStart={() => onPrefetchTab?.(tab.id)}
                  className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl active:scale-95 transition-all duration-150 ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon
                    className={`w-[17px] h-[17px] transition-transform ${
                      isActive ? 'stroke-[2.2]' : 'stroke-[1.85]'
                    }`}
                  />
                  <span
                    className={`text-[9.5px] mt-1 truncate max-w-full tracking-tight leading-none ${
                      isActive ? 'font-bold text-white' : 'font-semibold text-slate-600'
                    }`}
                  >
                    {tab.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
