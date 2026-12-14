import React, { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, ChevronRight } from 'lucide-react';

const nf = new Intl.NumberFormat('en-IN');
const fmt = (v) => nf.format(v || 0);

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1';

const totalOf = (r) => r.total_tickets || r.totalTickets || 0;
const ncmcOf = (r) => r.ncmc_cards || r.noOfNCMCcard || 0;
const qrOf = (r) => r.total_qr || r.noOfTotal_QR || 0;
const ondcOf = (r) => r.ondc_rides || r.noOfONDCQR || 0;

function dateText(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function previousIso(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function relativeLabel(label) {
  if (!label) return '';
  return label.replace(/^(\d+)d ago$/, '$1 days ago');
}

function Delta({ pct, inProgress }) {
  if (inProgress) return <span className="text-xs text-slate-400">In progress</span>;
  if (pct == null) return <span className="text-slate-300">—</span>;
  const up = pct >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-[13px] font-medium tabular-nums ${
        up ? 'text-emerald-700' : 'text-rose-700'
      }`}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

function MixBar({ ncmc, qr }) {
  const sum = ncmc + qr;
  if (!sum) return null;
  const a = (ncmc / sum) * 100;
  return (
    <div
      className="flex h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
      role="img"
      aria-label={`NCMC ${a.toFixed(0)} percent, QR ${(100 - a).toFixed(0)} percent`}
    >
      <div className="bg-blue-600" style={{ width: `${a}%` }} />
      <div className="bg-slate-400" style={{ width: `${100 - a}%` }} />
    </div>
  );
}

function Dot({ className }) {
  return <span className={`inline-block h-2 w-2 rounded-full ${className}`} aria-hidden="true" />;
}

// Small status note under the date. Only exceptions are called out, so normal rows stay quiet.
function StatusNote({ row }) {
  const rel = relativeLabel(row.label);
  if (!row.isAvailable) return <span className="text-xs text-slate-400">Not recorded</span>;
  if (row.daysAgo === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        {rel || 'Today'} · still updating
      </span>
    );
  }
  const final = !row.status || /verified|dayclose|archived/i.test(row.status);
  return (
    <span className="text-xs text-slate-500">
      {rel}
      {!final && <span className="ml-1.5 font-medium text-amber-700">· Not final</span>}
    </span>
  );
}

export default function ArchivedSnapshots({ rows = [], onInspect }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'recorded'

  const recorded = useMemo(() => rows.filter((r) => r.isAvailable), [rows]);

  const totalsByDate = useMemo(() => {
    const m = new Map();
    recorded.forEach((r) => m.set(r.date, totalOf(r)));
    return m;
  }, [recorded]);

  const list = useMemo(
    () =>
      rows
        .slice()
        .reverse()
        .filter((r) => (filter === 'recorded' ? r.isAvailable : true))
        .map((r) => {
          const total = totalOf(r);
          const prev = totalsByDate.get(previousIso(r.date));
          const pct = r.isAvailable && r.daysAgo !== 0 && prev ? ((total - prev) / prev) * 100 : null;
          return { row: r, total, ncmc: ncmcOf(r), qr: qrOf(r), ondc: ondcOf(r), pct };
        }),
    [rows, filter, totalsByDate]
  );

  const open = (row) => onInspect && onInspect(row.date, row);

  return (
    <section
      aria-labelledby="archive-heading"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <h3 id="archive-heading" className="text-base font-semibold text-slate-900">
            Archived daily snapshots
          </h3>
          <p className="mt-0.5 text-[13px] text-slate-500">
            {recorded.length} recorded · {rows.length - recorded.length} not recorded
          </p>
        </div>

        <div role="group" aria-label="Filter snapshots" className="inline-flex self-start rounded-lg bg-slate-100 p-0.5 sm:self-auto">
          {[
            { id: 'all', label: `All ${rows.length}` },
            { id: 'recorded', label: `Recorded ${recorded.length}` }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${FOCUS} ${
                filter === f.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 && (
        <p className="py-12 text-center text-sm text-slate-400">No snapshots match this filter.</p>
      )}

      {/* Mobile list */}
      {list.length > 0 && (
        <ul className="divide-y divide-slate-100 md:hidden">
          {list.map(({ row, total, ncmc, qr, ondc, pct }) => (
            <li key={row.date}>
              <button
                type="button"
                onClick={() => open(row)}
                className={`block w-full px-4 py-3.5 text-left transition-colors active:bg-slate-50 ${FOCUS} focus-visible:ring-inset ${
                  row.isAvailable ? '' : 'bg-slate-50/60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">{dateText(row.date)}</div>
                    <div className="mt-0.5">
                      <StatusNote row={row} />
                    </div>
                  </div>
                  {row.isAvailable && (
                    <div className="shrink-0 text-right">
                      <div className="text-base font-semibold tabular-nums text-slate-900">{fmt(total)}</div>
                      <div className="mt-0.5">
                        <Delta pct={pct} inProgress={row.daysAgo === 0} />
                      </div>
                    </div>
                  )}
                </div>

                {row.isAvailable && (
                  <div className="mt-3">
                    <MixBar ncmc={ncmc} qr={qr} />
                    <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Dot className="bg-blue-600" />
                        NCMC <span className="font-medium text-slate-800">{fmt(ncmc)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Dot className="bg-slate-400" />
                        QR <span className="font-medium text-slate-800">{fmt(qr)}</span>
                      </span>
                      <span>
                        ONDC <span className="font-medium text-slate-800">{fmt(ondc)}</span>
                      </span>
                    </p>
                  </div>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Desktop table */}
      {list.length > 0 && (
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[780px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th scope="col" className="py-3 pl-5 pr-3 text-left font-medium">Date</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">Total riders</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">vs previous day</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">NCMC</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">QR</th>
                <th scope="col" className="px-3 py-3 text-right font-medium">ONDC</th>
                <th scope="col" className="w-44 px-3 py-3 text-left font-medium">Payment mix</th>
                <th scope="col" className="py-3 pl-3 pr-5"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map(({ row, total, ncmc, qr, ondc, pct }) => (
                <tr
                  key={row.date}
                  onClick={() => open(row)}
                  className={`cursor-pointer transition-colors hover:bg-slate-50 ${row.isAvailable ? '' : 'bg-slate-50/60'}`}
                >
                  <td className="py-3.5 pl-5 pr-3">
                    <div className="font-medium text-slate-900">{dateText(row.date)}</div>
                    <div className="mt-0.5">
                      <StatusNote row={row} />
                    </div>
                  </td>

                  {row.isAvailable ? (
                    <>
                      <td className="px-3 py-3.5 text-right text-[15px] font-semibold tabular-nums text-slate-900">{fmt(total)}</td>
                      <td className="px-3 py-3.5 text-right"><Delta pct={pct} inProgress={row.daysAgo === 0} /></td>
                      <td className="px-3 py-3.5 text-right tabular-nums text-slate-700">{fmt(ncmc)}</td>
                      <td className="px-3 py-3.5 text-right tabular-nums text-slate-700">{fmt(qr)}</td>
                      <td className="px-3 py-3.5 text-right tabular-nums text-slate-500">{fmt(ondc)}</td>
                      <td className="px-3 py-3.5">
                        <MixBar ncmc={ncmc} qr={qr} />
                        <div className="mt-1.5 text-xs tabular-nums text-slate-500">
                          {Math.round((ncmc / Math.max(1, ncmc + qr)) * 100)}% NCMC
                        </div>
                      </td>
                    </>
                  ) : (
                    <td colSpan={6} className="px-3 py-3.5 text-sm text-slate-400">No snapshot stored for this date</td>
                  )}

                  <td className="py-3.5 pl-3 pr-5 text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        open(row);
                      }}
                      className={`inline-flex items-center gap-0.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 ${FOCUS}`}
                    >
                      {row.isAvailable ? 'Inspect' : 'Details'}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200 bg-slate-50/60 px-4 py-3 text-xs text-slate-500 sm:px-5">
        <span className="inline-flex items-center gap-1.5"><Dot className="bg-blue-600" /> NCMC card</span>
        <span className="inline-flex items-center gap-1.5"><Dot className="bg-slate-400" /> QR tickets (ONDC is included in QR)</span>
        <span>Past days show final totals. Today is still updating.</span>
      </div>
    </section>
  );
}
