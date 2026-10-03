'use client';

import { useState } from 'react';
import {
  Code2,
  Flame,
  Target,
  CheckCircle2,
  Database,
  Download,
  Upload,
  RotateCcw,
} from 'lucide-react';
import { exportProgressJSON, importProgressJSON, resetAllProgress } from '@/lib/backupManager';
import { isSupabaseConfigured } from '@/lib/supabase';
import { toast } from 'sonner';

interface NavbarProps {
  solvedCount: number;
  totalProblems: number;
  currentStreak: number;
  dailyGoal: number;
  solvedToday: number;
  onDataResetOrImport?: () => void;
}

export function Navbar({
  solvedCount,
  totalProblems,
  currentStreak,
  dailyGoal,
  solvedToday,
  onDataResetOrImport,
}: NavbarProps) {
  const [showMenu, setShowMenu] = useState(false);
  const percentage = totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0;

  const handleExport = () => {
    try {
      exportProgressJSON();
      toast.success('Progress exported successfully!');
      setShowMenu(false);
    } catch {
      toast.error('Failed to export progress');
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const result = await importProgressJSON(file);
      toast.success(`Restored ${result.count} solved problems!`);
      setShowMenu(false);
      onDataResetOrImport?.();
    } catch {
      toast.error('Invalid backup file. Import failed.');
    } finally {
      e.target.value = '';
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all progress? This action cannot be undone.')) {
      resetAllProgress();
      toast.info('Progress has been reset');
      setShowMenu(false);
      onDataResetOrImport?.();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#080c16]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-purple-500/20 ring-1 ring-white/10 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Code2 className="h-5 w-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-white sm:text-lg">
                DSA Quest
              </span>
              <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                PRO
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {totalProblems} Curated Interview Problems
            </p>
          </div>
        </div>

        {/* Center Live Stats */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Solved Progress Pill */}
          <div className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs">
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-slate-400">Solved:</span>
            <span className="font-semibold text-white">
              {solvedCount} <span className="text-slate-500">/ {totalProblems}</span>
            </span>
            <span className="rounded bg-cyan-500/15 px-1.5 py-0.2 text-[10px] font-bold text-cyan-300">
              {percentage}%
            </span>
          </div>

          {/* Streak Pill */}
          <div className="flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 px-3.5 py-1.5 text-xs text-orange-300">
            <Flame className="h-3.5 w-3.5 text-orange-400 fill-orange-400" />
            <span className="font-semibold">{currentStreak}</span>
            <span className="text-orange-400/80 font-normal">Day Streak</span>
          </div>

          {/* Goal Pill */}
          <div className="flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-3.5 py-1.5 text-xs text-purple-300">
            <Target className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-purple-300/80">Today:</span>
            <span className="font-semibold">{solvedToday} / {dailyGoal}</span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Cloud Sync Status */}
          <div
            title={isSupabaseConfigured ? 'Connected to Supabase cloud' : 'Offline / LocalStorage mode'}
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
          >
            <span className={`h-2 w-2 rounded-full ${isSupabaseConfigured ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]'}`} />
            <span className="text-[11px] hidden sm:inline text-slate-400 font-medium">
              {isSupabaseConfigured ? 'Cloud Sync' : 'Local Storage'}
            </span>
          </div>

          {/* Data Management Menu Button */}
          <div className="relative">
            <button
              onClick={() => setShowMenu((prev) => !prev)}
              aria-label="Data and backup options"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:border-white/20"
            >
              <Database className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Backup & Sync</span>
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div
                className="absolute right-0 mt-2 w-56 rounded-xl border border-white/10 bg-[#0e1526] p-1.5 shadow-2xl backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="px-3 py-2 border-b border-white/5">
                  <p className="text-xs font-semibold text-white">Data Management</p>
                  <p className="text-[10px] text-slate-400">Save or transfer your progress</p>
                </div>

                <div className="py-1">
                  <button
                    onClick={handleExport}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    <span>Export Progress (JSON)</span>
                  </button>

                  <label className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer">
                    <Upload className="h-4 w-4 text-purple-400" />
                    <span>Import Backup (JSON)</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="pt-1 border-t border-white/5">
                  <button
                    onClick={handleReset}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4 text-rose-400" />
                    <span>Reset All Progress</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
