'use client';

import { useState, useEffect } from 'react';
import { Target, Check, Pencil, Plus, Minus, Sparkles } from 'lucide-react';
import { setDailyGoal } from '@/lib/dailyGoal';
import { toast } from 'sonner';

interface DailyGoalCardProps {
  goal: number;
  solvedToday: number;
  onGoalChange?: (newGoal: number) => void;
}

export function DailyGoalCard({ goal, solvedToday, onGoalChange }: DailyGoalCardProps) {
  const [editing, setEditing] = useState(false);
  const [inputVal, setInputVal] = useState(String(goal));

  useEffect(() => {
    setInputVal(String(goal));
  }, [goal]);

  const percentage = Math.min(Math.round((solvedToday / goal) * 100), 100);
  const isComplete = solvedToday >= goal && goal > 0;
  const remaining = Math.max(0, goal - solvedToday);

  const handleUpdateGoal = (newVal: number) => {
    if (newVal < 1 || newVal > 50) return;
    try {
      setDailyGoal(newVal);
      onGoalChange?.(newVal);
      setEditing(false);
      toast.success(`Daily goal set to ${newVal} problems!`);
    } catch {
      toast.error('Failed to update daily goal');
    }
  };

  const handleSave = () => {
    const parsed = parseInt(inputVal, 10);
    if (isNaN(parsed) || parsed < 1 || parsed > 50) {
      toast.error('Enter a goal between 1 and 50');
      return;
    }
    handleUpdateGoal(parsed);
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 ${
        isComplete
          ? 'border-cyan-500/40 bg-gradient-to-br from-cyan-950/30 via-[#0e1526]/80 to-[#0e1526]/90 shadow-[0_8px_30px_rgba(6,182,212,0.15)]'
          : 'border-cyan-500/20 bg-gradient-to-br from-cyan-950/20 via-[#0e1526]/80 to-[#0e1526]/90 hover:border-cyan-500/35 hover:shadow-[0_8px_30px_rgba(6,182,212,0.08)]'
      }`}
    >
      {/* Glow pulse when complete */}
      {isComplete && (
        <div className="pointer-events-none absolute inset-0 bg-cyan-400/[0.03] animate-pulse" />
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
              isComplete ? 'bg-cyan-500/25 text-cyan-300' : 'bg-cyan-500/15 text-cyan-400'
            }`}
          >
            <Target className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Daily Target</h3>
            <p className="text-[10px] text-slate-400">Today's Focus</p>
          </div>
        </div>

        {/* Quick Stepper or Edit Button */}
        {!editing ? (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleUpdateGoal(goal - 1)}
              disabled={goal <= 1}
              aria-label="Decrease daily goal"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <Minus className="h-3 w-3" />
            </button>
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              <span className="font-mono">{goal}</span>
              <Pencil className="h-2.5 w-2.5 text-slate-500" />
            </button>
            <button
              onClick={() => handleUpdateGoal(goal + 1)}
              disabled={goal >= 50}
              aria-label="Increase daily goal"
              className="flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5">
            <input
              type="number"
              min={1}
              max={50}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
              className="w-12 rounded border border-cyan-500/50 bg-[#080c16] px-1.5 py-0.5 text-center text-xs font-bold text-white focus:outline-none"
            />
            <button
              onClick={handleSave}
              className="flex h-6 w-6 items-center justify-center rounded bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"
            >
              <Check className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {/* Main Metric */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-4xl font-extrabold tracking-tight text-white font-mono">
          {solvedToday}
        </span>
        <span className="text-sm font-medium text-slate-400">
          of <strong className="text-slate-200 font-mono">{goal}</strong> problems solved
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className={isComplete ? 'font-semibold text-cyan-300' : 'text-slate-400'}>
            {isComplete ? 'Goal achieved for today!' : `${remaining} more needed today`}
          </span>
          <span className="font-mono font-semibold text-cyan-400">{percentage}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${
              isComplete
                ? 'bg-gradient-to-r from-cyan-400 to-teal-300'
                : 'bg-gradient-to-r from-cyan-600 to-cyan-400'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Footer status */}
      <div className="mt-3.5 flex items-center gap-1.5 text-xs text-slate-400 border-t border-white/5 pt-3">
        {isComplete ? (
          <>
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-cyan-300 font-medium">Daily target complete — stellar performance!</span>
          </>
        ) : (
          <span>Target resets at midnight automatically.</span>
        )}
      </div>
    </div>
  );
}