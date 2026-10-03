'use client';

import { Flame, Trophy, CalendarCheck } from 'lucide-react';

interface StreakCardProps {
  current: number;
  best: number;
}

export function StreakCard({ current, best }: StreakCardProps) {
  const isPersonalBest = current > 0 && current >= best;
  const progressToBest = best > 0 ? Math.min((current / best) * 100, 100) : 0;
  const daysToBeat = Math.max(0, best - current + 1);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-950/25 via-[#0e1526]/80 to-[#0e1526]/90 p-5 backdrop-blur-xl transition-all duration-300 hover:border-orange-500/40 hover:shadow-[0_8px_30px_rgba(249,115,22,0.12)]">
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl"
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400">
            <Flame className="h-4 w-4 fill-orange-400" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">Streak</h3>
            <p className="text-[10px] text-slate-400">Consistency Tracker</p>
          </div>
        </div>

        {isPersonalBest ? (
          <span className="flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
            <Trophy className="h-3 w-3" /> Personal Best
          </span>
        ) : (
          <div className="flex items-center gap-1 text-[11px] text-slate-400">
            <Trophy className="h-3 w-3 text-amber-400" />
            <span>Best: <strong className="text-white font-mono">{best}d</strong></span>
          </div>
        )}
      </div>

      {/* Main Metric */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold tracking-tight text-white font-mono">
          {current}
        </span>
        <span className="text-sm font-medium text-slate-400">
          consecutive {current === 1 ? 'day' : 'days'}
        </span>
      </div>

      {/* Progress Bar to Best Streak */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>{current >= best ? 'Streak record matched!' : `${daysToBeat} more days to beat PB`}</span>
          <span className="font-mono text-orange-300">{Math.round(progressToBest)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-700 ease-out"
            style={{ width: `${progressToBest}%` }}
          />
        </div>
      </div>

      {/* Motivational footer */}
      <div className="mt-3.5 flex items-center gap-1.5 text-xs text-slate-400 border-t border-white/5 pt-3">
        <CalendarCheck className="h-3.5 w-3.5 text-orange-400" />
        <span>
          {current > 0
            ? 'Keep the momentum going today!'
            : 'Solve a problem today to ignite your streak!'}
        </span>
      </div>
    </div>
  );
}