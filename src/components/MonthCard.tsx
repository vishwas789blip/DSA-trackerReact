'use client';

import { useState, useMemo } from 'react';
import { ChevronDown, Calendar, CheckCircle2 } from 'lucide-react';
import { Month } from '@/lib/dsa-problems';
import { WeekSection } from './WeekSection';

interface MonthCardProps {
  month: Month;
  isExpanded: boolean;
  onToggleExpand: () => void;
  solved: Set<string>;
  onToggleProblem: (problemId: string) => void;
  difficultyFilter?: 'all' | 'easy' | 'med' | 'hard';
  statusFilter?: 'all' | 'unsolved' | 'solved';
  searchTerm?: string;
}

interface MonthMeta {
  icon: string;
  gradient: string;
  tag: string;
  days: string;
}

const MONTH_META: Record<string, MonthMeta> = {
  m1: { icon: '🟢', gradient: 'from-emerald-600/30 to-teal-600/30 border-emerald-500/30 text-emerald-300', tag: 'Basics & Arrays', days: 'Problems 1–100' },
  m2: { icon: '🔵', gradient: 'from-cyan-600/30 to-blue-600/30 border-cyan-500/30 text-cyan-300', tag: 'Binary Search & Strings', days: 'Problems 101–200' },
  m3: { icon: '🔴', gradient: 'from-pink-600/30 to-rose-600/30 border-pink-500/30 text-pink-300', tag: 'Linked List & Trees', days: 'Problems 201–300' },
  m4: { icon: '🟣', gradient: 'from-purple-600/30 to-indigo-600/30 border-purple-500/30 text-purple-300', tag: 'DP & Graphs', days: 'Problems 301–387' },
};

const FALLBACK_META = MONTH_META.m1;

export function MonthCard({
  month,
  isExpanded,
  onToggleExpand,
  solved,
  onToggleProblem,
  difficultyFilter = 'all',
  statusFilter = 'all',
  searchTerm = '',
}: MonthCardProps) {
  const [activeWeek, setActiveWeek] = useState(0);

  const meta = MONTH_META[month.id.toLowerCase()] ?? FALLBACK_META;

  const { totalProblems, solvedProblems, percentage } = useMemo(() => {
    let total = 0;
    let solvedCount = 0;
    for (const w of month.weeks) {
      total += w.probs.length;
      solvedCount += w.probs.filter((p) => solved.has(p.id)).length;
    }
    return {
      totalProblems: total,
      solvedProblems: solvedCount,
      percentage: total > 0 ? Math.round((solvedCount / total) * 100) : 0,
    };
  }, [month.weeks, solved]);

  const isComplete = solvedProblems === totalProblems && totalProblems > 0;

  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        isExpanded
          ? 'border-white/[0.14] bg-[#0c1220]/80 shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
          : 'border-white/[0.08] bg-[#0c1220]/60 hover:border-white/[0.15] hover:bg-[#0c1220]/80'
      } backdrop-blur-xl`}
    >
      {/* ── Month Header ── */}
      <button
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left transition-colors"
      >
        {/* Left: Icon & Title */}
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${meta.gradient} shadow-md text-xl`}
          >
            <span>{meta.icon}</span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {month.name}
              </h2>
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] sm:text-xs font-semibold ${meta.gradient}`}
              >
                {meta.tag}
              </span>
              {isComplete && (
                <span className="flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" /> Month Done
                </span>
              )}
            </div>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              <span>{month.weeks.length} Sections</span>
              <span className="text-slate-600">·</span>
              <span>{meta.days}</span>
              <span className="text-slate-600">·</span>
              <span className="font-mono text-slate-300 font-semibold">{totalProblems} Problems</span>
            </p>
          </div>
        </div>

        {/* Right: Progress Meter & Chevron */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-1 font-mono text-xs text-slate-300">
              <span className="font-bold text-white">{solvedProblems}</span>
              <span className="text-slate-500">/ {totalProblems}</span>
              <span className="ml-1 text-[11px] font-bold text-cyan-400">({percentage}%)</span>
            </div>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-700 ease-out ${
                  isComplete
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                    : 'bg-gradient-to-r from-cyan-500 to-purple-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <ChevronDown
            aria-hidden="true"
            className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
              isExpanded ? 'rotate-180 text-cyan-400' : ''
            }`}
          />
        </div>
      </button>

      {/* ── Expanded Content ── */}
      {isExpanded && (
        <div className="border-t border-white/[0.08] p-4 sm:p-5 pt-3">
          {/* Week Tabs Navigation */}
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-none" role="tablist">
            {month.weeks.map((week, idx) => {
              const weekSolved = week.probs.filter((p) => solved.has(p.id)).length;
              const isActive = activeWeek === idx;

              return (
                <button
                  key={idx}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveWeek(idx)}
                  className={`flex flex-col items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold transition-all shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 text-white border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <span>{week.name.startsWith('Section') ? week.name.split(':')[0] : `Section ${idx + 1}`}</span>
                  <span
                    className={`mt-0.5 font-mono text-[10px] ${
                      isActive ? 'text-cyan-300 font-bold' : 'text-slate-500'
                    }`}
                  >
                    {weekSolved}/{week.probs.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Week Section */}
          <WeekSection
            week={month.weeks[activeWeek]}
            weekNumber={activeWeek + 1}
            solved={solved}
            onToggleProblem={onToggleProblem}
            difficultyFilter={difficultyFilter}
            statusFilter={statusFilter}
            searchTerm={searchTerm}
          />
        </div>
      )}
    </div>
  );
}