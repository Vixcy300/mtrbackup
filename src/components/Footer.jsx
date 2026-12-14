import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-10 md:mt-16 border-t border-slate-200 bg-white pb-28 md:pb-8 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Independent Public Transit Analytics</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              This dashboard is a community-driven transit data visualization tool created for commuters, researchers, and urban planners. It is not affiliated with, endorsed by, or an official representation of Chennai Metro Rail Limited (CMRL).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span>Public Transit Analytics</span>
            <span className="text-slate-300">|</span>
            <span>Refreshes every 15m</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
