import React, { useMemo } from 'react';
import {
  Zap,
  TrendingUp,
  CreditCard,
  QrCode,
  Smartphone,
  MessageSquare,
  Wallet,
  Activity
} from 'lucide-react';
import MetricCard from '../components/MetricCard';

const CORRIDOR_GUIDE = [
  {
    id: 'line1',
    name: 'Line 01 · Blue Line',
    dotClass: 'bg-blue-600',
    length: '32.65 km',
    stations: 26,
    route: 'Wimco Nagar Depot ↔ Chennai Central ↔ Guindy ↔ Chennai Airport'
  },
  {
    id: 'line2',
    name: 'Line 02 · Green Line',
    dotClass: 'bg-emerald-600',
    length: '22.00 km',
    stations: 17,
    route: 'M.G.R. Central ↔ CMBT ↔ Vadapalani ↔ St. Thomas Mount'
  },
  {
    id: 'line4',
    name: 'Corridor 04 · Yellow Line',
    dotClass: 'bg-amber-500',
    length: '14.60 km',
    stations: 11,
    route: 'Poonamallee Bypass ↔ Porur ↔ Vadapalani'
  }
];

function formatPct(value, total) {
  if (!total || value <= 0) return '0.0';
  return ((value / total) * 100).toFixed(1);
}

export default function SystemOverview({ ticketData, phpdtData, dateIndex }) {
  const total = ticketData?.totalTickets || 0;
  const ncmc = ticketData?.noOfNCMCcard || 0;
  const svc = ticketData?.noOfSVC || 0;
  const ondc = ticketData?.noOfONDCQR || 0;
  const paperQR = ticketData?.noOfPaperQR || 0;
  const whatsapp = ticketData?.noOfWhatsAppQR || 0;
  const mobileQR = ticketData?.noOfMobileQR || 0;
  const tvm = ticketData?.noOfTVM || 0;

  const paperAndTvm = paperQR + tvm;
  const digitalCount = Math.max(0, total - paperAndTvm);
  const digitalPctNum = total > 0 ? (digitalCount / total) * 100 : 0;
  const ncmcPctNum = total > 0 ? (ncmc / total) * 100 : 0;
  const ondcPctNum = total > 0 ? (ondc / total) * 100 : 0;

  // Remaining channels (Paytm, PhonePe, Static, Event, UTP, etc.)
  const otherChannels = Math.max(
    0,
    total - (ncmc + svc + paperQR + ondc + whatsapp + mobileQR)
  );

  // High-level 3-bucket summary bar (Smart Cards vs. Digital QR vs. Paper/Counter)
  const cardsTotal = ncmc + svc;
  const digitalQrTotal = Math.max(0, total - cardsTotal - paperAndTvm);

  const cardsPct = total > 0 ? (cardsTotal / total) * 100 : 0;
  const digitalQrPct = total > 0 ? (digitalQrTotal / total) * 100 : 0;
  const paperPct = total > 0 ? (paperAndTvm / total) * 100 : 0;

  // Extract highest PHPDT load across corridors if phpdtData is loaded
  const peakPhdtLoad = useMemo(() => {
    if (!phpdtData || typeof phpdtData !== 'object') return null;

    const ignore = new Set([
      'transfromdate',
      'transtodate',
      'sap',
      'swd',
      'smm',
      'scc',
      'pob',
      'sva',
      'sva4'
    ]);

    let maxLoad = 0;
    Object.values(phpdtData).forEach(arr => {
      if (!Array.isArray(arr) || !arr[0]) return;
      Object.entries(arr[0]).forEach(([k, v]) => {
        if (!ignore.has(k.toLowerCase()) && typeof v === 'number' && v > maxLoad) {
          maxLoad = v;
        }
      });
    });

    return maxLoad > 0 ? maxLoad : null;
  }, [phpdtData]);

  const channels = [
    {
      label: 'Singara Chennai Card (NCMC)',
      count: ncmc,
      icon: CreditCard,
      barClass: 'bg-blue-600',
      iconClass: 'text-blue-600'
    },
    {
      label: 'Store Value Card (SVC)',
      count: svc,
      icon: Wallet,
      barClass: 'bg-sky-500',
      iconClass: 'text-sky-600'
    },
    {
      label: 'Paper QR Ticket (Kiosks)',
      count: paperQR,
      icon: QrCode,
      barClass: 'bg-violet-600',
      iconClass: 'text-violet-600'
    },
    {
      label: 'ONDC Mobility (Rapido, Uber, RedBus, Namma Yatri)',
      count: ondc,
      icon: Smartphone,
      barClass: 'bg-amber-500',
      iconClass: 'text-amber-600'
    },
    {
      label: 'WhatsApp QR Chatbot',
      count: whatsapp,
      icon: MessageSquare,
      barClass: 'bg-emerald-600',
      iconClass: 'text-emerald-600'
    },
    {
      label: 'Mobile & Other Digital QR',
      count: mobileQR + otherChannels,
      icon: QrCode,
      barClass: 'bg-slate-600',
      iconClass: 'text-slate-500'
    }
  ];

  return (
    <div className="space-y-6 text-slate-900">
      {/* Operational Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-base font-semibold text-slate-950 tracking-tight">
            System Overview & Modal Analytics
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Network-wide passenger throughput, digital ticketing adoption, and Chennai Metro corridor summary
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                dateIndex === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
              }`}
            />
            {dateIndex === 0 ? 'Live telemetry' : '24h verified archive'}
          </span>

          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white text-slate-600 border border-slate-200 font-medium tabular-nums">
            54 Stations · 3 Corridors
          </span>
        </div>
      </div>

      {/* Top 4 Executive KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Daily Inflow"
          value={total}
          subtext={dateIndex === 0 ? 'Live gate entries across all lines' : 'Verified full-day ridership'}
          icon={TrendingUp}
          variant="hero"
          badge={dateIndex === 0 ? 'Live' : '24h Total'}
        />
        <MetricCard
          title="Digital Ticket Adoption"
          value={`${digitalPctNum.toFixed(1)}%`}
          subtext="Smart cards, Mobile QR, WhatsApp & ONDC"
          icon={Zap}
          variant="emerald"
          progress={digitalPctNum}
        />
        <MetricCard
          title="Singara Chennai Card"
          value={`${ncmcPctNum.toFixed(1)}%`}
          subtext={`${ncmc.toLocaleString('en-IN')} NCMC commuter tap-ins`}
          icon={CreditCard}
          variant="blue"
          progress={ncmcPctNum}
        />
        <MetricCard
          title="ONDC Mobility Rides"
          value={ondc}
          subtext={`${ondcPctNum.toFixed(1)}% booked via open mobility apps`}
          icon={Smartphone}
          variant="orange"
          progress={ondcPctNum}
        />
      </div>

      {/* Main Content Grid: Ticketing Mix + Network Alignment */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Left (7 cols): Ticketing Modal Split */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-2xs p-3.5 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-950">
                  Ticketing Modal Split & Channel Adoption
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Payment channel distribution across AFC gates and digital partners
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md tabular-nums self-start sm:self-auto">
                {total.toLocaleString('en-IN')} total
              </span>
            </div>

            {/* Combined 3-Bucket Summary Bar */}
            <div className="mt-4 pb-5 border-b border-slate-100">
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex gap-px">
                {cardsPct > 0 && (
                  <div
                    className="h-full bg-blue-600 transition-all duration-500"
                    style={{ width: `${cardsPct}%` }}
                  />
                )}
                {digitalQrPct > 0 && (
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${digitalQrPct}%` }}
                  />
                )}
                {paperPct > 0 && (
                  <div
                    className="h-full bg-violet-500 transition-all duration-500"
                    style={{ width: `${paperPct}%` }}
                  />
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>Smart Cards</span>
                  <strong className="text-slate-900">{cardsPct.toFixed(1)}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Digital QR & ONDC</span>
                  <strong className="text-slate-900">{digitalQrPct.toFixed(1)}%</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-violet-500" />
                  <span>Paper & Counter</span>
                  <strong className="text-slate-900">{paperPct.toFixed(1)}%</strong>
                </span>
              </div>
            </div>

            {/* Individual Channel Rows */}
            <div className="mt-4 space-y-4">
              {channels.map(ch => {
                const Icon = ch.icon;
                const pctStr = formatPct(ch.count, total);
                const pctNum = total > 0 ? Math.min(100, (ch.count / total) * 100) : 0;

                return (
                  <div key={ch.label}>
                    <div className="flex items-center justify-between gap-3 text-[13px] mb-1.5">
                      <span className="inline-flex items-center gap-2 font-medium text-slate-800 min-w-0">
                        <Icon className={`w-4 h-4 stroke-[1.75] flex-shrink-0 ${ch.iconClass}`} />
                        <span className="truncate">{ch.label}</span>
                      </span>

                      <div className="flex items-baseline gap-2 flex-shrink-0 tabular-nums">
                        <span className="font-semibold text-slate-950">
                          {ch.count.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-slate-500 w-11 text-right">
                          {pctStr}%
                        </span>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${ch.barClass}`}
                        style={{ width: ch.count > 0 ? `max(4px, ${pctNum}%)` : '0%' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Right (5 cols): Corridor Directory & System Health */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-2xs p-3.5 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="pb-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-950">
                Network Alignment Guide
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Operational Chennai Metro corridors and primary hubs
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {CORRIDOR_GUIDE.map(corridor => (
                <div key={corridor.id} className="py-3.5 first:pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-900">
                      <span className={`w-2 h-2 rounded-full ${corridor.dotClass}`} />
                      <span>{corridor.name}</span>
                    </div>
                    <span className="text-xs font-medium text-slate-600 tabular-nums">
                      {corridor.length} · {corridor.stations} stns
                    </span>
                  </div>
                  <p className="mt-1 pl-4 text-xs text-slate-500 leading-relaxed">
                    {corridor.route}
                  </p>
                </div>
              ))}
            </div>

            {/* Peak Section Load Callout (when PHPDT data is available) */}
            {peakPhdtLoad !== null && (
              <div className="mt-4 p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Activity className="w-4 h-4 stroke-[1.75] text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900">
                      Peak Corridor Section Load
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Highest recorded PHPDT across lines
                    </div>
                  </div>
                </div>
                <div className="text-right tabular-nums flex-shrink-0">
                  <span className="text-sm font-semibold text-slate-950">
                    {peakPhdtLoad.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-slate-500 ml-1">pax/hr</span>
                </div>
              </div>
            )}
          </div>

          {/* Footer Specifications */}
          <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span>Interchanges: Central, Alandur, Vadapalani</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              100% Electric
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}