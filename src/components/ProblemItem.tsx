'use client';

import React from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { Problem } from '@/lib/dsa-problems';

type Difficulty = 'easy' | 'med' | 'hard';
type Platform = 'LC' | 'GFG' | 'CN' | 'IB' | 'HR' | 'CF' | 'PATTERN' | 'BASIC' | 'PRACTICE';

interface ProblemItemProps {
  problem: Problem;
  isSolved: boolean;
  onToggle: () => void;
}

const DIFFICULTY_STYLES: Record<Difficulty, { label: string; style: string }> = {
  easy: {
    label: 'Easy',
    style: 'text-emerald-400 border-emerald-500/25 bg-emerald-500/10',
  },
  med: {
    label: 'Med',
    style: 'text-amber-400 border-amber-500/25 bg-amber-500/10',
  },
  hard: {
    label: 'Hard',
    style: 'text-rose-400 border-rose-500/25 bg-rose-500/10',
  },
};

const PLATFORM_STYLES: Record<Platform, { name: string; style: string }> = {
  LC: { name: 'LeetCode', style: 'text-amber-300 border-amber-500/20 bg-amber-500/10' },
  GFG: { name: 'GFG', style: 'text-emerald-300 border-emerald-500/20 bg-emerald-500/10' },
  CN: { name: 'CodingNinjas', style: 'text-orange-300 border-orange-500/20 bg-orange-500/10' },
  IB: { name: 'InterviewBit', style: 'text-blue-300 border-blue-500/20 bg-blue-500/10' },
  HR: { name: 'HackerRank', style: 'text-teal-300 border-teal-500/20 bg-teal-500/10' },
  CF: { name: 'Codeforces', style: 'text-purple-300 border-purple-500/20 bg-purple-500/10' },
  PATTERN: { name: 'Pattern', style: 'text-fuchsia-300 border-fuchsia-500/20 bg-fuchsia-500/10' },
  BASIC: { name: 'Basic', style: 'text-indigo-300 border-indigo-500/20 bg-indigo-500/10' },
  PRACTICE: { name: 'Practice', style: 'text-cyan-300 border-cyan-500/20 bg-cyan-500/10' },
};

const PLATFORM_URL_MATCHERS: Array<[string, Platform]> = [
  ['geeksforgeeks', 'GFG'],
  ['codingninjas', 'CN'],
  ['interviewbit', 'IB'],
  ['hackerrank', 'HR'],
  ['codeforces', 'CF'],
];

function resolveProblemUrl(problem: Problem): string {
  if (!problem.lc) return `https://www.google.com/search?q=${encodeURIComponent(problem.n + ' dsa problem')}`;
  if (problem.lc.startsWith('EXT:')) return problem.lc.slice(4);
  return `https://leetcode.com/problems/${problem.lc}/`;
}

function getPlatform(problem: Problem): Platform {
  if (problem.lc) {
    if (!problem.lc.startsWith('EXT:')) return 'LC';
    const lower = problem.lc.toLowerCase();
    const match = PLATFORM_URL_MATCHERS.find(([kw]) => lower.includes(kw));
    if (match) return match[1];
  }

  if (problem.s === 'Patterns') return 'PATTERN';
  if (problem.s === 'Basic') return 'BASIC';
  return 'PRACTICE';
}

export function ProblemItem({ problem, isSolved, onToggle }: ProblemItemProps) {
  const platformKey = getPlatform(problem);
  const platform = PLATFORM_STYLES[platformKey];
  const difficulty = problem.d as Difficulty | undefined;
  const diffInfo = difficulty ? DIFFICULTY_STYLES[difficulty] : null;

  const handleOpenLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(resolveProblemUrl(problem), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      onClick={onToggle}
      className={`group flex items-center justify-between px-3.5 py-3 sm:px-5 sm:py-3.5 border-b border-white/[0.04] transition-all duration-150 cursor-pointer ${
        isSolved
          ? 'bg-emerald-500/[0.02] hover:bg-emerald-500/[0.05]'
          : 'hover:bg-white/[0.03]'
      }`}
    >
      {/* ── Left Content ── */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
        {/* Serial Number */}
        <span className="hidden sm:inline-block w-8 shrink-0 text-right font-mono text-xs tabular-nums text-slate-500">
          #{String(problem.id).padStart(3, '0')}
        </span>

        {/* Custom Checkbox */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-label={isSolved ? 'Mark problem as unsolved' : 'Mark problem as solved'}
          className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-all duration-200 ${
            isSolved
              ? 'bg-emerald-500 border-emerald-400 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
              : 'border-slate-600 bg-white/[0.02] group-hover:border-cyan-400/60'
          }`}
        >
          {isSolved && <Check className="h-3.5 w-3.5 stroke-[3]" />}
        </button>

        {/* Problem Title & Subtopic */}
        <div className="min-w-0 flex-1 pr-2">
          <div className="flex items-center gap-2">
            <span
              className={`truncate text-sm font-medium transition-all ${
                isSolved
                  ? 'text-slate-500 line-through'
                  : 'text-slate-100 group-hover:text-cyan-300'
              }`}
            >
              {problem.n}
            </span>
          </div>
          {problem.s && (
            <span className="text-[11px] text-slate-500 truncate block sm:hidden">
              {problem.s}
            </span>
          )}
        </div>
      </div>

      {/* ── Right Meta & Action ── */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Topic Tag (Desktop) */}
        {problem.s && (
          <span className="hidden lg:inline-block rounded-md border border-white/5 bg-white/[0.03] px-2 py-0.5 text-xs text-slate-400 font-medium">
            {problem.s}
          </span>
        )}

        {/* Difficulty Badge */}
        {diffInfo && (
          <span
            className={`rounded-md border px-2 py-0.5 text-[10px] sm:text-xs font-semibold ${diffInfo.style}`}
          >
            {diffInfo.label}
          </span>
        )}

        {/* Platform Badge */}
        <span
          className={`rounded-md border px-2 py-0.5 text-[10px] sm:text-xs font-medium ${platform.style}`}
        >
          {platform.name}
        </span>

        {/* Solve Link Button */}
        <button
          onClick={handleOpenLink}
          title={`Solve ${problem.n} on ${platform.name}`}
          className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors"
        >
          <ExternalLink className="h-3 w-3" />
          <span className="hidden md:inline font-medium">Solve</span>
        </button>
      </div>
    </div>
  );
}