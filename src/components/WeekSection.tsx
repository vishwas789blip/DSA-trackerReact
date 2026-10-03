'use client';

import { useState, useMemo } from 'react';
import { ChevronDown, EyeOff, Eye, CheckCircle2 } from 'lucide-react';
import { Problem } from '@/lib/dsa-problems';
import { ProblemItem } from './ProblemItem';

interface Week {
  name?: string;
  day?: string;
  topics?: string[];
  probs: Problem[];
}

interface WeekSectionProps {
  week: Week;
  weekNumber: number;
  solved: Set<string>;
  onToggleProblem: (problemId: string) => void;
  difficultyFilter?: 'all' | 'easy' | 'med' | 'hard';
  statusFilter?: 'all' | 'unsolved' | 'solved';
  searchTerm?: string;
}

export function WeekSection({
  week,
  weekNumber,
  solved,
  onToggleProblem,
  difficultyFilter = 'all',
  statusFilter = 'all',
  searchTerm = '',
}: WeekSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [hideSolved, setHideSolved] = useState(false);

  const { solvedCount, total, percentage } = useMemo(() => {
    const total = week.probs.length;
    const solvedCount = week.probs.filter((p) => solved.has(p.id)).length;
    return {
      solvedCount,
      total,
      percentage: total > 0 ? Math.round((solvedCount / total) * 100) : 0,
    };
  }, [week.probs, solved]);

  // Apply filters
  const visibleProblems = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();

    return week.probs.filter((p) => {
      // Search match
      if (q) {
        const matchesName = p.n.toLowerCase().includes(q);
        const matchesSubtopic = p.s?.toLowerCase().includes(q);
        const matchesPlatform = p.lc?.toLowerCase().includes(q);
        if (!matchesName && !matchesSubtopic && !matchesPlatform) return false;
      }

      // Difficulty match
      if (difficultyFilter !== 'all' && p.d !== difficultyFilter) {
        return false;
      }

      // Status match
      const isSolved = solved.has(p.id);
      if (statusFilter === 'solved' && !isSolved) return false;
      if (statusFilter === 'unsolved' && isSolved) return false;

      // Hide solved local toggle
      if (hideSolved && isSolved) return false;

      return true;
    });
  }, [week.probs, solved, searchTerm, difficultyFilter, statusFilter, hideSolved]);

  const isComplete = solvedCount === total && total > 0;

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c1220]/50 backdrop-blur-md transition-all">
      {/* ── Section Header ── */}
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        {/* Left: Week title + topic tags */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-bold text-white">
              {week.name || `Week ${weekNumber}`}
            </h3>
            {isComplete && (
              <span className="flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3 w-3" /> Complete
              </span>
            )}
          </div>

          {(week.day || (week.topics && week.topics.length > 0)) && (
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {week.day && (
                <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300">
                  {week.day}
                </span>
              )}
              {week.topics?.map((topic) => (
                <span
                  key={topic}
                  className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-400 font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right: Progress bar & Chevron */}
        <div className="flex shrink-0 items-center gap-3.5">
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <span className={solvedCount > 0 ? 'font-bold text-cyan-400' : ''}>
                {solvedCount}
              </span>
              <span className="text-slate-600">/</span>
              <span>{total}</span>
              <span className="text-[10px] text-slate-500">({percentage}%)</span>
            </div>
            <div className="h-1.5 w-20 sm:w-24 overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  isComplete
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                    : 'bg-gradient-to-r from-cyan-500 to-indigo-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </div>
      </button>

      {/* ── Problem List ── */}
      {isExpanded && (
        <div className="border-t border-white/[0.06]">
          {/* Controls Bar */}
          {solvedCount > 0 && statusFilter === 'all' && (
            <div className="flex items-center justify-between border-b border-white/[0.04] bg-white/[0.015] px-4 py-2 sm:px-5">
              <span className="text-xs text-slate-500 font-medium">
                {hideSolved ? 'Solved problems hidden' : `${solvedCount} solved in this week`}
              </span>
              <button
                onClick={() => setHideSolved((prev) => !prev)}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                {hideSolved ? (
                  <>
                    <Eye className="h-3 w-3 text-cyan-400" />
                    <span>Show Solved</span>
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3 w-3 text-slate-400" />
                    <span>Hide Solved</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Problems */}
          {visibleProblems.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-slate-500">
              No problems match current filters in this week.
            </div>
          ) : (
            <div>
              {visibleProblems.map((problem) => (
                <ProblemItem
                  key={problem.id}
                  problem={problem}
                  isSolved={solved.has(problem.id)}
                  onToggle={() => onToggleProblem(problem.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}