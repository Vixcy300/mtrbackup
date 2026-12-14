import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Moon, RotateCcw, Calendar, X, Check, Train, Clock } from 'lucide-react';

/**
 * Overnight service-closed experience
 *
 * Pre-midnight (23:55:00 – 23:59:59 IST, live mode):
 *   - Follows the REAL India Standard Time wall clock second-by-second.
 *   - Keeps dashboard counters live (factor = 1) until 12:00:00 AM IST actually arrives.
 *   - Automatically transitions into the closing & counter-reset sequence at real midnight.
 *
 * Post-midnight (00:00:00 – 04:29:59 IST) or manual Replay:
 *   - Replays at true 1s/tick for the final 5s countdown on Replay, or shows live IST midnight
 *     before running the 5-step closing checklist, dashboard counter sweep to 0, and standby.
 */
const T_POST_MIDNIGHT_INTRO = 5500; // hold "Midnight reached" card for 5.5s before checklist
const T_REPLAY_COUNTDOWN = 5000;    // 5 real seconds: 11:59:55 PM -> 12:00:00 AM (1s per tick)
const T_REPLAY_HOLD = 1200;         // hold 12:00:00 AM before checklist
const T_TASK = 1500;                // 5 checklist steps × 1.5s = 7500ms
const T_TASKS_DURATION = T_TASK * 5;
const T_CLEAR_OFFSET = T_TASK * 3;  // step 4 ("Clearing counters") starts rolling overlay total -> 0
const T_CLEAR_DURATION = Math.round(T_TASK * 1.5);
const T_OVERLAY_FADE = 600;
const T_SWEEP_OFFSET = 400;
const T_SWEEP_DURATION = 3200;

const clamp01 = (n) => Math.max(0, Math.min(1, n));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const fmt = (n) => Math.round(n).toLocaleString('en-IN');

function getISTClockState(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).formatToParts(date);
    const h = parseInt(parts.find((p) => p.type === 'hour')?.value || '0', 10) % 24;
    const m = parseInt(parts.find((p) => p.type === 'minute')?.value || '0', 10);
    const s = parseInt(parts.find((p) => p.type === 'second')?.value || '0', 10);

    const isPreMidnight = h === 23 && m >= 55;
    const secondsToMidnight = isPreMidnight ? (23 - h) * 3600 + (59 - m) * 60 + (60 - s) : 0;

    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const clockText = `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')} ${period}`;

    const remMin = Math.floor(secondsToMidnight / 60);
    const remSec = secondsToMidnight % 60;
    const countdownText = `${String(remMin).padStart(2, '0')}:${String(remSec).padStart(2, '0')}`;

    return { h, m, s, isPreMidnight, secondsToMidnight, clockText, countdownText };
  } catch {
    return {
      h: 0,
      m: 0,
      s: 0,
      isPreMidnight: false,
      secondsToMidnight: 0,
      clockText: '12:00:00 AM',
      countdownText: '00:00'
    };
  }
}

const STEPS = [
  { id: 1, short: 'Day closed' },
  { id: 2, short: 'Reset' },
  { id: 3, short: 'Standby' }
];

const buildTasks = (archivedTotal) => [
  { label: 'Locking final count', detail: `${archivedTotal} rides recorded for the service day` },
  { label: 'Archiving ridership', detail: 'Saving daily totals to history' },
  { label: 'Saving hourly flow', detail: 'Peak hour and line-wise data stored' },
  { label: 'Clearing counters', detail: 'Dashboard counters reset to 0 next' },
  { label: 'Starting new service day', detail: 'Live data resumes when services start at 04:51 AM IST' }
];

function Stepper({ stage }) {
  return (
    <ol className="grid grid-cols-3 gap-2">
      {STEPS.map((s) => {
        const done = stage > s.id || (stage === 3 && s.id === 3);
        const current = stage === s.id && !done;
        return (
          <li key={s.id} className="flex min-w-0 items-center gap-1.5">
            <span
              className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border text-[9px] font-semibold transition-all duration-500 ${
                done
                  ? 'border-emerald-500/60 bg-emerald-50 text-emerald-600'
                  : current
                  ? 'border-blue-500/70 bg-blue-50 text-blue-600'
                  : 'border-slate-300 text-slate-400'
              }`}
            >
              {done ? <Check className="h-2.5 w-2.5" /> : s.id}
            </span>
            <span
              className={`truncate text-[11px] font-medium transition-colors duration-500 ${
                done || current ? 'text-slate-800' : 'text-slate-400'
              }`}
            >
              {s.short}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function MidnightMascotBanner({
  isActive,
  skipOverlay = false,
  onAnimationShown,
  previousTotal = 281984,
  onProgressFactor,
  onSwitchToYesterday,
  onDismiss
}) {
  const [phase, setPhase] = useState('intro'); // intro | closing | reset | standby
  const [activeTask, setActiveTask] = useState(0); // 0..4 active, 5 = all done
  const [clockState, setClockState] = useState(() => getISTClockState());
  const [midnightReached, setMidnightReached] = useState(() => !getISTClockState().isPreMidnight);
  const [overlayOpen, setOverlayOpen] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [localReplay, setLocalReplay] = useState(0);

  const rafRef = useRef(null);
  const startRef = useRef(0);
  const sequenceOriginRef = useRef(null); // performance.now() when midnight sequence starts
  const preMidnightSkippedRef = useRef(false);
  const shownFiredRef = useRef(false);
  const phaseRef = useRef('intro');
  const taskRef = useRef(0);
  const clockTextRef = useRef('');
  const midnightReachedRef = useRef(false);
  const exitingRef = useRef(false);
  const overlayOpenRef = useRef(true);
  const backdropRef = useRef(null);
  const fillRef = useRef(null);
  const markerRef = useRef(null);
  const overlayCountRef = useRef(null);

  const total = Number(previousTotal || 281984);
  const archivedTotal = fmt(total);
  const tasks = buildTasks(archivedTotal);

  // Skip closes the pre-midnight wait overlay (keeping dashboard live until 12:00 AM IST),
  // or jumps straight to the dashboard counter sweep once midnight/closing is active.
  const skip = () => {
    const isReplay = localReplay > 0;
    if (!isReplay && getISTClockState().isPreMidnight) {
      preMidnightSkippedRef.current = true;
      exitingRef.current = true;
      overlayOpenRef.current = false;
      setExiting(true);
      setOverlayOpen(false);
      onProgressFactor?.(1);
      return;
    }

    const introDur = isReplay ? T_REPLAY_COUNTDOWN + T_REPLAY_HOLD : T_POST_MIDNIGHT_INTRO;
    const tasksEndOffset = introDur + T_TASKS_DURATION;
    if (sequenceOriginRef.current === null) {
      sequenceOriginRef.current = performance.now() - tasksEndOffset;
    } else {
      sequenceOriginRef.current = performance.now() - tasksEndOffset;
    }
  };

  useEffect(() => {
    if (!isActive) {
      onProgressFactor?.(1);
      return;
    }

    const isReplay = localReplay > 0;
    const initialClock = getISTClockState();

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || (skipOverlay && !isReplay)) {
      if (!initialClock.isPreMidnight) {
        phaseRef.current = 'standby';
        midnightReachedRef.current = true;
        setPhase('standby');
        setMidnightReached(true);
        setActiveTask(5);
        setOverlayOpen(false);
        onProgressFactor?.(0);
        return;
      }
      // Still pre-midnight (23:55–23:59 IST): stay non-blocking, keep live numbers, wait for 12:00 AM IST
      phaseRef.current = 'intro';
      midnightReachedRef.current = false;
      setPhase('intro');
      setMidnightReached(false);
      setClockState(initialClock);
      setOverlayOpen(false);
      onProgressFactor?.(1);
      const waitTimer = setInterval(() => {
        const nextClock = getISTClockState();
        setClockState(nextClock);
        if (!nextClock.isPreMidnight) {
          clearInterval(waitTimer);
          midnightReachedRef.current = true;
          phaseRef.current = 'standby';
          setMidnightReached(true);
          setPhase('standby');
          setActiveTask(5);
          onProgressFactor?.(0);
          onAnimationShown?.();
        }
      }, 500);
      return () => clearInterval(waitTimer);
    }

    // Reset state for live run or replay
    const startAsPreMidnight = !isReplay && initialClock.isPreMidnight;
    phaseRef.current = 'intro';
    taskRef.current = 0;
    clockTextRef.current = '';
    midnightReachedRef.current = !startAsPreMidnight && !isReplay;
    exitingRef.current = false;
    overlayOpenRef.current = true;
    preMidnightSkippedRef.current = false;
    shownFiredRef.current = false;

    setPhase('intro');
    setActiveTask(0);
    setMidnightReached(!startAsPreMidnight && !isReplay);
    setClockState(initialClock);
    setExiting(false);
    setOverlayOpen(true);
    onProgressFactor?.(1);

    startRef.current = performance.now();
    sequenceOriginRef.current = startAsPreMidnight ? null : startRef.current;

    if (!startAsPreMidnight && !isReplay) {
      shownFiredRef.current = true;
      onAnimationShown?.();
    }

    const introDur = isReplay ? T_REPLAY_COUNTDOWN + T_REPLAY_HOLD : T_POST_MIDNIGHT_INTRO;
    const clearStartOffset = introDur + T_CLEAR_OFFSET;
    const clearEndOffset = clearStartOffset + T_CLEAR_DURATION;
    const tasksEndOffset = introDur + T_TASKS_DURATION;
    const overlayGoneOffset = tasksEndOffset + T_OVERLAY_FADE;
    const sweepStartOffset = tasksEndOffset + T_SWEEP_OFFSET;
    const sweepEndOffset = sweepStartOffset + T_SWEEP_DURATION;
    const totalOffset = sweepEndOffset + 100;

    const tick = (now) => {
      const elapsedFromMount = now - startRef.current;
      const realClock = getISTClockState();

      // ─── PHASE 0: Waiting for real midnight (23:55:00 – 23:59:59 IST) ───
      if (!isReplay && sequenceOriginRef.current === null) {
        if (realClock.isPreMidnight) {
          if (clockTextRef.current !== realClock.clockText) {
            clockTextRef.current = realClock.clockText;
            setClockState(realClock);
          }

          if (!preMidnightSkippedRef.current && backdropRef.current) {
            const frostOp = 0.55 * easeInOutCubic(clamp01(elapsedFromMount / 1400));
            backdropRef.current.style.opacity = String(frostOp);
            const blur = `blur(${(frostOp * 8).toFixed(1)}px)`;
            backdropRef.current.style.backdropFilter = blur;
            backdropRef.current.style.webkitBackdropFilter = blur;
          }

          onProgressFactor?.(1);
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        // Real IST clock just reached 12:00:00 AM!
        sequenceOriginRef.current = preMidnightSkippedRef.current
          ? now - tasksEndOffset // user skipped pre-midnight modal: run quiet reset sweep only
          : now;
        midnightReachedRef.current = true;
        setMidnightReached(true);

        if (!shownFiredRef.current) {
          shownFiredRef.current = true;
          onAnimationShown?.();
        }
      }

      // ─── MIDNIGHT SEQUENCE (triggered at real 12:00:00 AM, or immediately on post-midnight / replay) ───
      const ms = now - sequenceOriginRef.current;

      // Clock display during intro:
      // - Replay: real 1s-per-tick countdown 11:59:55 PM -> 12:00:00 AM over 5000ms
      // - Live: actual real IST wall clock (12:00:00 AM at midnight, or current IST after midnight)
      if (isReplay) {
        const replayDone = ms >= T_REPLAY_COUNTDOWN;
        if (replayDone !== midnightReachedRef.current) {
          midnightReachedRef.current = replayDone;
          setMidnightReached(replayDone);
        }
        const secIndex = Math.min(5, Math.floor(ms / 1000));
        const nextText =
          secIndex >= 5 ? '12:00:00 AM' : `11:59:${String(55 + secIndex).padStart(2, '0')} PM`;
        const rem = Math.max(0, 5 - secIndex);
        const remText = `00:${String(rem).padStart(2, '0')}`;
        if (clockTextRef.current !== nextText) {
          clockTextRef.current = nextText;
          setClockState({
            ...realClock,
            isPreMidnight: !replayDone,
            secondsToMidnight: rem,
            clockText: nextText,
            countdownText: remText
          });
        }
      } else {
        if (!midnightReachedRef.current) {
          midnightReachedRef.current = true;
          setMidnightReached(true);
        }
        if (clockTextRef.current !== realClock.clockText) {
          clockTextRef.current = realClock.clockText;
          setClockState(realClock);
        }
      }

      // Backdrop frost progression
      let op;
      if (ms < introDur * 0.65) {
        op = 0.55 * easeInOutCubic(ms / (introDur * 0.65));
      } else if (ms < introDur) {
        op = 0.55 + 0.45 * easeInOutCubic((ms - introDur * 0.65) / (introDur * 0.35));
      } else {
        op = 1;
      }
      if (backdropRef.current) {
        backdropRef.current.style.opacity = String(op);
        const blur = `blur(${(op * 8).toFixed(1)}px)`;
        backdropRef.current.style.backdropFilter = blur;
        backdropRef.current.style.webkitBackdropFilter = blur;
      }

      // Overlay train marker follows the checklist progress
      const overlayProgress = easeInOutCubic(clamp01((ms - introDur) / T_TASKS_DURATION));
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${overlayProgress})`;
      if (markerRef.current) markerRef.current.style.left = `${overlayProgress * 100}%`;

      // Big number inside overlay rolls down from archivedTotal -> 0 during "Clearing counters"
      if (overlayCountRef.current) {
        const clearProgress = easeInOutCubic(
          clamp01((ms - clearStartOffset) / (clearEndOffset - clearStartOffset))
        );
        const currentOverlayNum = Math.round(total * (1 - clearProgress));
        overlayCountRef.current.textContent = fmt(currentOverlayNum);
      }

      // Dashboard counters: held at full until the overlay lifts, then count down visibly
      const sweep = easeInOutCubic(
        clamp01((ms - sweepStartOffset) / (sweepEndOffset - sweepStartOffset))
      );
      onProgressFactor?.(1 - sweep);

      // Phase
      const nextPhase =
        ms < introDur
          ? 'intro'
          : ms < tasksEndOffset
          ? 'closing'
          : ms < sweepEndOffset
          ? 'reset'
          : 'standby';
      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase;
        setPhase(nextPhase);
      }

      // Checklist
      const nextTask = ms < introDur ? 0 : Math.min(5, Math.floor((ms - introDur) / T_TASK));
      if (nextTask !== taskRef.current) {
        taskRef.current = nextTask;
        setActiveTask(nextTask);
      }

      if (ms >= tasksEndOffset && !exitingRef.current) {
        exitingRef.current = true;
        setExiting(true);
      }
      if (ms >= overlayGoneOffset && overlayOpenRef.current) {
        overlayOpenRef.current = false;
        setOverlayOpen(false);
      }

      if (ms < totalOffset) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        onProgressFactor?.(0);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, localReplay, onProgressFactor]);

  // Lock page scroll while the overlay is up
  useEffect(() => {
    if (!isActive || !overlayOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isActive, overlayOpen]);

  if (!isActive) return null;

  const stage = phase === 'standby' ? 3 : phase === 'reset' ? 2 : 1;

  const title =
    stage === 1
      ? midnightReached
        ? 'Service day closed'
        : 'Midnight close'
      : stage === 2
      ? 'Resetting counters'
      : 'Overnight standby';

  const subtitle =
    stage === 1
      ? midnightReached
        ? `Archiving ${archivedTotal} rides from yesterday`
        : `Reset in ${clockState.countdownText} · Archiving ${archivedTotal} rides at midnight`
      : stage === 2
      ? 'Clearing today’s counters for the next service day'
      : 'Services resume at 04:51 AM IST · Yesterday’s data is archived';

  const handleReplay = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setLocalReplay((n) => n + 1);
  };

  const clockText = clockState.clockText;

  const phaseLabel = phase === 'closing' ? 'Closing the service day' : 'Service day closed';

  const overlay = overlayOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Service day reset"
      className={`fixed inset-0 z-[9999] text-slate-900 transition-opacity duration-500 ease-out ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Light backdrop: starts transparent so the normal dashboard is visible first */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-gradient-to-b from-[#f8fafc] via-white to-[#eaf2ff]"
        style={{ opacity: 0 }}
      />

      <div
        className="relative z-10 flex h-full flex-col"
        style={{
          paddingTop: 'max(env(safe-area-inset-top, 0px), 16px)',
          paddingBottom: 'max(env(safe-area-inset-bottom, 0px), 20px)'
        }}
      >
        {/* Top bar (only shown on opaque full-screen checklist so it never collides with page header during frost intro) */}
        {phase !== 'intro' && (
          <div className="flex items-center justify-between px-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600">
              <Moon className="h-3.5 w-3.5 text-blue-600" />
              <span>Chennai Metro</span>
            </div>
            <button
              type="button"
              onClick={skip}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              Skip
            </button>
          </div>
        )}

        {/* ============ INTRO: clock over the normal page ============ */}
        {phase === 'intro' && (
          <div className="flex flex-1 items-center justify-center px-5">
            <div
              className="w-full max-w-xs rounded-2xl border border-slate-200/95 bg-white/95 px-6 py-6 text-center shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-md"
              style={{ animation: 'mmb-fade-up 600ms ease-out both' }}
            >
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                <Clock className="h-3.5 w-3.5" />
                <span>India Standard Time</span>
              </div>
              <div className="mt-3 text-[clamp(2rem,10vw,3rem)] font-bold tabular-nums leading-none tracking-tight text-slate-900">
                {clockText}
              </div>
              {!midnightReached && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-0.5 text-[11px] font-semibold tabular-nums text-blue-700">
                  <span>Resets in {clockState.countdownText}</span>
                </div>
              )}
              <p className="mt-3.5 text-[12.5px] leading-relaxed text-slate-600">
                {midnightReached
                  ? 'Thank you for riding with Chennai Metro today. Please wait a moment while data is processed and prepared for the new day.'
                  : 'Thank you for riding with Chennai Metro today. At midnight, please wait briefly as today’s data is processed and prepared for the new day.'}
              </p>
              <button
                type="button"
                onClick={skip}
                className="mt-4 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-1.5 text-[11.5px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                {midnightReached ? 'Skip' : 'Continue browsing'}
              </button>
            </div>
          </div>
        )}

        {/* ============ MAIN: held count, checklist, track ============ */}
        {phase !== 'intro' && (
          <>
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div key={phaseLabel} style={{ animation: 'mmb-fade-up 450ms ease-out both' }}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                  {phaseLabel}
                </p>
              </div>

              <div
                ref={overlayCountRef}
                className={`mt-4 font-black leading-none tracking-[-0.03em] tabular-nums transition-colors duration-500 ${
                  activeTask >= 4 ? 'text-emerald-600' : 'text-slate-900'
                }`}
                style={{ fontSize: 'clamp(3.25rem, 18vw, 6.5rem)' }}
              >
                {activeTask >= 4 ? '0' : archivedTotal}
              </div>
              <p className="mt-2.5 text-xs text-slate-500">
                {activeTask >= 4
                  ? 'Daily counters cleared · Ready for the new service day'
                  : activeTask === 3
                  ? 'Clearing previous day counters down to zero...'
                  : 'Passengers counted on the closed service day'}
              </p>

              {/* Checklist: more breathing room between steps */}
              <ul className="mt-9 w-full max-w-sm space-y-3.5 text-left">
                {tasks.map((t, i) => {
                  const done = i < activeTask;
                  const active = i === activeTask;
                  return (
                    <li
                      key={t.label}
                      className={`flex items-start gap-3.5 rounded-xl border px-4 py-3 transition-all duration-500 ${
                        active
                          ? 'border-blue-200 bg-blue-50/80 shadow-[0_6px_18px_rgba(37,99,235,0.10)]'
                          : done
                          ? 'border-emerald-200 bg-emerald-50/60'
                          : 'border-slate-200 bg-white/70'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                          done
                            ? 'border-emerald-500/60 bg-emerald-100 text-emerald-600'
                            : active
                            ? 'border-blue-500/70 bg-blue-100'
                            : 'border-slate-300'
                        }`}
                      >
                        {done ? (
                          <Check className="h-2.5 w-2.5" />
                        ) : active ? (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600" />
                        ) : null}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-[13.5px] font-semibold ${
                            done || active ? 'text-slate-900' : 'text-slate-400'
                          }`}
                        >
                          {t.label}
                        </div>
                        {active && (
                          <div
                            className="mt-1 text-[12px] leading-snug text-slate-500"
                            style={{ animation: 'mmb-fade-up 400ms ease-out both' }}
                          >
                            {t.detail}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Track */}
            <div className="mx-auto w-full max-w-md px-6">
              <div className="relative h-1 rounded-full bg-slate-200">
                <div
                  ref={fillRef}
                  className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                  style={{ transform: 'scaleX(0)', willChange: 'transform' }}
                />
                <div
                  ref={markerRef}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: '0%', willChange: 'left' }}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-300 bg-white shadow-[0_2px_10px_rgba(37,99,235,0.25)]">
                    <Train className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                </div>
              </div>
              <div className="mt-3 flex justify-between text-[10.5px] font-medium uppercase tracking-wider text-slate-400">
                <span>Closed day</span>
                <span>New day</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      <style>{`
        @keyframes mmb-fade-up {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Portal escapes the page's stacking context so the sticky header is covered too */}
      {overlay && typeof document !== 'undefined' ? createPortal(overlay, document.body) : null}

      {/* ============ COMPACT INLINE BANNER (light) ============ */}
      <section
        aria-label="Overnight service status"
        aria-live="polite"
        className="relative overflow-hidden rounded-xl border border-slate-200/85 bg-white px-3 py-2.5 text-slate-900 shadow-[0_2px_12px_rgba(15,23,42,0.05)] sm:px-4 sm:py-3"
      >
        <div className="pointer-events-none absolute -top-12 -right-8 h-28 w-28 rounded-full bg-blue-100/50 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50">
              {stage === 3 ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-blue-600" />
              )}
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <h3 className="truncate text-[13px] font-semibold tracking-tight">{title}</h3>
            </div>
          </div>

          <div className="flex flex-shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10.5px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              <span>Replay</span>
            </button>
            {onSwitchToYesterday && (
              <button
                type="button"
                onClick={onSwitchToYesterday}
                className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-1 text-[10.5px] font-medium text-blue-700 transition-colors hover:bg-blue-100"
              >
                <Calendar className="h-2.5 w-2.5" />
                <span>Yesterday</span>
              </button>
            )}
            {onDismiss && (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Hide overnight banner"
                className="-mr-0.5 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <p className="relative z-10 mt-1 truncate text-[11px] text-slate-500">{subtitle}</p>

        <div className="relative z-10 mt-2">
          <div className="h-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                stage === 3 ? 'w-full bg-emerald-500' : stage === 2 ? 'w-2/3 bg-blue-500' : 'w-[10%] bg-blue-500'
              }`}
            />
          </div>
          <div className="mt-1.5">
            <Stepper stage={stage} />
          </div>
        </div>
      </section>
    </>
  );
}