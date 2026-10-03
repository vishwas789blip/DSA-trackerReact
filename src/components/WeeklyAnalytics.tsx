'use client';

import { BarChart3, Trophy } from 'lucide-react';
import { type WeeklyAnalyticsData } from '@/lib/weeklyAnalytics';

interface WeeklyAnalyticsProps {
  data: WeeklyAnalyticsData;
}

export function WeeklyAnalytics({ data }: WeeklyAnalyticsProps) {
  const maxSolved = Math.max(...data.days.map((d) => d.solved), 1);
  const todayLabel = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()];

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0c1220]/80 p-5 backdrop-blur-xl transition-all duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
            <BarChart3 className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Weekly Velocity</h3>
            <p className="text-[11px] text-slate-400">7-Day Solving Consistency</p>
          </div>
        </div>

        {/* 3 Metric Pills */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-1.5 text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Week Solved</span>
            <span className="font-mono text-base font-extrabold text-white">{data.totalSolved}</span>
          </div>

          <div className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-1.5 text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Daily Average</span>
            <span className="font-mono text-base font-extrabold text-cyan-300">{data.averageSolved}</span>
          </div>

          <div className="rounded-xl border border-white/5 bg-white/[0.03] px-3 py-1.5 text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Peak Day</span>
            <div className="flex items-center justify-end gap-1">
              <Trophy className="h-3 w-3 text-amber-400" />
              <span className="font-mono text-base font-extrabold text-amber-300">
                {data.bestDay !== '-' ? `${data.bestDay} (${data.bestSolved})` : '-'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern 7-Day Vertical Velocity Bars */}
      <div className="mt-5">
        <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-36 pt-4 pb-1">
          {data.days.map((item) => {
            const isToday = item.day === todayLabel;
            const barHeightPct = Math.max((item.solved / maxSolved) * 100, item.solved > 0 ? 12 : 4);

            return (
              <div key={item.day} className="flex flex-col items-center h-full justify-end group">
                {/* Solved Count Label */}
                <span
                  className={`text-[11px] font-mono font-bold mb-1.5 transition-all ${
                    item.solved > 0
                      ? isToday
                        ? 'text-cyan-300 scale-110'
                        : 'text-slate-300'
                      : 'text-slate-600'
                  }`}
                >
                  {item.solved}
                </span>

                {/* Vertical Bar Container */}
                <div
                  className={`relative w-full max-w-[42px] rounded-lg overflow-hidden flex flex-col justify-end transition-all duration-300 ${
                    isToday
                      ? 'bg-cyan-500/10 ring-1 ring-cyan-500/40'
                      : 'bg-white/[0.03] hover:bg-white/[0.06]'
                  }`}
                  style={{ height: '80px' }}
                >
                  {/* Fill Bar */}
                  <div
                    className={`w-full rounded-md transition-all duration-700 ease-out ${
                      isToday
                        ? 'bg-gradient-to-t from-cyan-500 to-indigo-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                        : item.solved > 0
                        ? 'bg-gradient-to-t from-indigo-600 to-cyan-500'
                        : 'bg-slate-800/40'
                    }`}
                    style={{ height: `${barHeightPct}%` }}
                  />
                </div>

                {/* Day of Week Label */}
                <div className="mt-2 text-center">
                  <span
                    className={`text-xs font-semibold ${
                      isToday
                        ? 'text-cyan-400 font-bold'
                        : 'text-slate-400'
                    }`}
                  >
                    {item.day}
                  </span>
                  {isToday && (
                    <span className="block text-[9px] uppercase tracking-wider text-cyan-400/80 font-bold">
                      Today
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default WeeklyAnalytics;