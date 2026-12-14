import React from 'react';

export default function MetricCard({
  title,
  value,
  subtext,
  icon: Icon,
  badge,
  variant = 'default', // 'default', 'hero', 'blue', 'emerald', 'purple', 'orange'
  progress,
  className = ''
}) {
  const isHero = variant === 'hero';

  const accentMap = {
    default: { bar: 'bg-neutral-900', dot: 'bg-neutral-400', icon: 'text-neutral-600' },
    hero: { bar: 'bg-white', dot: 'bg-emerald-400', icon: 'text-neutral-300' },
    blue: { bar: 'bg-blue-600', dot: 'bg-blue-600', icon: 'text-blue-600' },
    emerald: { bar: 'bg-emerald-600', dot: 'bg-emerald-600', icon: 'text-emerald-600' },
    purple: { bar: 'bg-violet-600', dot: 'bg-violet-600', icon: 'text-violet-600' },
    orange: { bar: 'bg-amber-600', dot: 'bg-amber-600', icon: 'text-amber-600' },
  };

  const accent = accentMap[variant] || accentMap.default;

  return (
    <div
      className={`rounded-2xl sm:rounded-lg border p-4 sm:p-5 transition-colors duration-150 flex flex-col justify-between shadow-[0_4px_20px_rgba(15,23,42,0.04)] sm:shadow-none ${
        isHero
          ? 'bg-neutral-950 border-neutral-800 text-white'
          : 'bg-white border-slate-200/80 sm:border-neutral-200 hover:border-neutral-300 text-neutral-900'
      } ${className}`}
    >
      <div>
        {/* Header Row */}
        <div className="flex items-start sm:items-center justify-between gap-1.5 sm:gap-2 mb-2.5 sm:mb-3">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${accent.dot}`} />
            <span
              className={`text-[12.5px] sm:text-[13px] font-semibold sm:font-medium leading-tight sm:truncate ${
                isHero ? 'text-neutral-300' : 'text-neutral-600'
              }`}
            >
              {title}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {badge && (
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium ${
                  isHero
                    ? 'bg-white/10 text-neutral-200'
                    : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {badge === 'Live' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                )}
                {badge}
              </span>
            )}
            {Icon && <Icon className={`w-5 h-5 sm:w-6 sm:h-6 stroke-[1.9] flex-shrink-0 ${accent.icon}`} />}
          </div>
        </div>

        {/* Primary Value */}
        <div
          className={`text-[26px] sm:text-[28px] font-bold sm:font-semibold tracking-tight tabular-nums leading-none ${
            isHero ? 'text-white' : 'text-neutral-950'
          }`}
        >
          {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
        </div>

        {/* Subtext */}
        {subtext && (
          <p
            className={`mt-2 text-[12px] leading-snug ${
              isHero ? 'text-neutral-400' : 'text-neutral-500'
            }`}
          >
            {subtext}
          </p>
        )}
      </div>

      {/* Share Progress Bar */}
      {typeof progress === 'number' && (
        <div
          className={`mt-4 pt-3 border-t ${
            isHero ? 'border-neutral-800' : 'border-neutral-100'
          }`}
        >
          <div className="flex items-center justify-between text-[11.5px] sm:text-[11px] mb-1.5">
            <span className={isHero ? 'text-neutral-400' : 'text-neutral-500'}>
              Share of total
            </span>
            <span
              className={`font-semibold sm:font-medium tabular-nums ${
                isHero ? 'text-neutral-200' : 'text-neutral-800'
              }`}
            >
              {progress.toFixed(1)}%
            </span>
          </div>
          <div
            className={`w-full h-1.5 sm:h-1 rounded-full overflow-hidden ${
              isHero ? 'bg-neutral-800' : 'bg-neutral-100'
            }`}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${accent.bar}`}
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}