'use client';

import { useMemo } from 'react';
import { CheckCircle2, Award } from 'lucide-react';
import { type TrackerStats } from '@/lib/stats';

interface StatsCardProps {
  stats: TrackerStats;
}

export function StatsCard({ stats }: StatsCardProps) {
  const {
    totalProblems,
    solvedCount,
    percentage,
    easySolved,
    easyTotal,
    mediumSolved,
    mediumTotal,
    hardSolved,
    hardTotal,
  } = stats;

  const milestone = useMemo(() => {
    if (percentage >= 90) return { label: 'FAANG Interview Ready 🏆', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' };
    if (percentage >= 60) return { label: 'Advanced Master ⚡', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' };
    if (percentage >= 30) return { label: 'Consistent Solver 🚀', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' };
    if (percentage >= 10) return { label: 'Building Momentum 🌱', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' };
    return { label: 'Getting Started 🎯', color: 'text-slate-400 border-white/10 bg-white/5' };
  }, [percentage]);

  const easyPct = easyTotal > 0 ? Math.round((easySolved / easyTotal) * 100) : 0;
  const medPct = mediumTotal > 0 ? Math.round((mediumSolved / mediumTotal) * 100) : 0;
  const hardPct = hardTotal > 0 ? Math.round((hardSolved / hardTotal) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* 5-Column KPI Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        
        {/* Total Solved Card */}
        <div className="col-span-1 relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-b from-cyan-950/30 to-[#0e1526]/80 p-4.5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/40 hover:shadow-[0_8px_30px_rgba(6,182,212,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Total Solved</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight text-white font-mono">{solvedCount}</span>
            <span className="text-xs font-medium text-slate-500 font-mono">/ {totalProblems}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-teal-400 transition-all duration-700 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Completion Rate */}
        <div className="col-span-1 relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-b from-purple-950/30 to-[#0e1526]/80 p-4.5 backdrop-blur-xl transition-all duration-300 hover:border-purple-500/40 hover:shadow-[0_8px_30px_rgba(168,85,247,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">Completion</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold tracking-tight text-white font-mono">{percentage}</span>
            <span className="text-sm font-semibold text-purple-300">%</span>
          </div>
          <div className="mt-3 flex items-center">
            <span className={`inline-block truncate rounded-md border px-2 py-0.5 text-[10px] font-semibold ${milestone.color}`}>
              {milestone.label}
            </span>
          </div>
        </div>

        {/* Easy Category */}
        <div className="col-span-1 rounded-2xl border border-emerald-500/20 bg-emerald-950/20 p-4.5 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_8px_30px_rgba(16,185,129,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">Easy</span>
            <span className="font-mono text-xs font-semibold text-emerald-300/80">{easyPct}%</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white font-mono">{easySolved}</span>
            <span className="text-xs text-slate-500 font-mono">/ {easyTotal}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-700 ease-out"
              style={{ width: `${easyPct}%` }}
            />
          </div>
        </div>

        {/* Medium Category */}
        <div className="col-span-1 rounded-2xl border border-amber-500/20 bg-amber-950/20 p-4.5 backdrop-blur-xl transition-all duration-300 hover:border-amber-500/40 hover:shadow-[0_8px_30px_rgba(245,158,11,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Medium</span>
            <span className="font-mono text-xs font-semibold text-amber-300/80">{medPct}%</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white font-mono">{mediumSolved}</span>
            <span className="text-xs text-slate-500 font-mono">/ {mediumTotal}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-amber-400 transition-all duration-700 ease-out"
              style={{ width: `${medPct}%` }}
            />
          </div>
        </div>

        {/* Hard Category */}
        <div className="col-span-2 sm:col-span-2 lg:col-span-1 rounded-2xl border border-rose-500/20 bg-rose-950/20 p-4.5 backdrop-blur-xl transition-all duration-300 hover:border-rose-500/40 hover:shadow-[0_8px_30px_rgba(244,63,94,0.1)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400">Hard</span>
            <span className="font-mono text-xs font-semibold text-rose-300/80">{hardPct}%</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-white font-mono">{hardSolved}</span>
            <span className="text-xs text-slate-500 font-mono">/ {hardTotal}</span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full rounded-full bg-rose-400 transition-all duration-700 ease-out"
              style={{ width: `${hardPct}%` }}
            />
          </div>
        </div>

      </div>

      {/* Segmented Cumulative Curriculum Bar */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0c1220]/60 px-4 py-3 backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-400">Curriculum Distribution</span>
          <span className="font-mono text-slate-300">
            {solvedCount} solved · {totalProblems - solvedCount} remaining
          </span>
        </div>
        
        {/* Multi-segment bar */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-800/60 gap-0.5">
          <div
            title={`Easy: ${easySolved} solved`}
            className="h-full bg-emerald-400 transition-all duration-500"
            style={{ width: `${totalProblems > 0 ? (easySolved / totalProblems) * 100 : 0}%` }}
          />
          <div
            title={`Medium: ${mediumSolved} solved`}
            className="h-full bg-amber-400 transition-all duration-500"
            style={{ width: `${totalProblems > 0 ? (mediumSolved / totalProblems) * 100 : 0}%` }}
          />
          <div
            title={`Hard: ${hardSolved} solved`}
            className="h-full bg-rose-400 transition-all duration-500"
            style={{ width: `${totalProblems > 0 ? (hardSolved / totalProblems) * 100 : 0}%` }}
          />
        </div>
      </div>
    </div>
  );
}