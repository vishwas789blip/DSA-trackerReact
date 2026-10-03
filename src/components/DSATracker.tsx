'use client';

import { useMemo, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { Sparkles, AlertCircle, ArrowUp } from 'lucide-react';

import { Navbar } from './Navbar';
import { StatsCard } from './StatsCard';
import { DailyGoalCard } from './DailyGoalCard';
import { StreakCard } from './StreakCard';
import { WeeklyAnalytics } from './WeeklyAnalytics';
import { FilterBar, type DifficultyFilter, type StatusFilter } from './FilterBar';
import { MonthCard } from './MonthCard';

import { DSA_MONTHS, type Problem } from '@/lib/dsa-problems';
import { useTrackerData } from '@/hooks/useTrackerData';
import { getDailyGoal } from '@/lib/dailyGoal';
import { getStreakData, type StreakData } from '@/lib/streak';
import { getWeeklyAnalytics, type WeeklyAnalyticsData } from '@/lib/weeklyAnalytics';

interface GoalState {
  goal: number;
  solvedToday: number;
}

function readLocalMetrics() {
  const goalData = getDailyGoal();
  const streakData = getStreakData();

  return {
    goal: {
      goal: goalData.goal,
      solvedToday: goalData.solvedToday,
    } satisfies GoalState,

    streak: {
      currentStreak: streakData.currentStreak,
      bestStreak: streakData.bestStreak,
      lastSolvedDate: streakData.lastSolvedDate,
    } satisfies StreakData,

    weeklyData: getWeeklyAnalytics() satisfies WeeklyAnalyticsData,
  };
}

export function DSATracker() {
  const { solved, stats, loading, toggleProblem } = useTrackerData();

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  // Month Accordion States
  const [expandedMonths, setExpandedMonths] = useState<Record<string, boolean>>({
    m1: true, // First month expanded by default
  });

  // Metrics
  const [goal, setGoal] = useState<GoalState>({ goal: 5, solvedToday: 0 });
  const [streak, setStreak] = useState<StreakData>({ currentStreak: 0, bestStreak: 0, lastSolvedDate: null });
  const [weeklyData, setWeeklyData] = useState<WeeklyAnalyticsData | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const applyMetrics = useCallback((metrics: ReturnType<typeof readLocalMetrics>) => {
    setGoal(metrics.goal);
    setStreak(metrics.streak);
    setWeeklyData(metrics.weeklyData);
  }, []);

  // Sync metrics whenever solved problems or loading state changes
  useEffect(() => {
    if (!loading) {
      applyMetrics(readLocalMetrics());
    }
  }, [loading, solved, applyMetrics]);

  // Scroll to top listener
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMonth = (monthId: string) => {
    setExpandedMonths((prev) => ({ ...prev, [monthId]: !prev[monthId] }));
  };

  const expandAllMonths = () => {
    const allExpanded: Record<string, boolean> = {};
    for (const m of DSA_MONTHS) {
      allExpanded[m.id] = true;
    }
    setExpandedMonths(allExpanded);
    toast.info('All months expanded');
  };

  const collapseAllMonths = () => {
    setExpandedMonths({});
    toast.info('All months collapsed');
  };

  const handleToggleProblem = useCallback(
    async (problemId: string) => {
      const isCurrentlySolved = solved.has(problemId);
      await toggleProblem(problemId);
      applyMetrics(readLocalMetrics());

      if (!isCurrentlySolved) {
        toast.success('Problem marked as solved! Keep it up 🔥');
      }
    },
    [toggleProblem, applyMetrics, solved]
  );

  const handleGoalChange = useCallback((newGoal: number) => {
    setGoal((prev) => ({ ...prev, goal: newGoal }));
  }, []);

  // Pick a random unsolved problem
  const handleRandomProblem = useCallback(() => {
    const allProblems: Array<{ problem: Problem; monthId: string; monthName: string }> = [];

    for (const month of DSA_MONTHS) {
      for (const week of month.weeks) {
        for (const prob of week.probs) {
          if (!solved.has(prob.id)) {
            allProblems.push({ problem: prob, monthId: month.id, monthName: month.name });
          }
        }
      }
    }

    if (allProblems.length === 0) {
      toast.success('All problems solved! You are completely placement ready! 🎉');
      return;
    }

    const randomIndex = Math.floor(Math.random() * allProblems.length);
    const chosen = allProblems[randomIndex];

    // Expand chosen month
    setExpandedMonths((prev) => ({ ...prev, [chosen.monthId]: true }));

    // Scroll to the month card smoothly
    const elem = document.getElementById(`month-${chosen.monthId}`);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    toast.info(`Random Pick: ${chosen.problem.n}`, {
      description: `${chosen.monthName} · ${chosen.problem.d.toUpperCase()} · #${chosen.problem.id}`,
    });
  }, [solved]);

  // Compute problem counts for filter tabs
  const problemCounts = useMemo(() => {
    let easy = 0;
    let med = 0;
    let hard = 0;
    let total = 0;

    for (const m of DSA_MONTHS) {
      for (const w of m.weeks) {
        for (const p of w.probs) {
          total++;
          if (p.d === 'easy') easy++;
          else if (p.d === 'med') med++;
          else if (p.d === 'hard') hard++;
        }
      }
    }

    return { total, easy, med, hard };
  }, []);

  // Filter months to show based on filters and search
  const filteredMonths = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();

    return DSA_MONTHS.filter((month) => {
      // Month name match
      if (q && month.name.toLowerCase().includes(q)) return true;

      // Has any problem in this month that matches all active filters
      return month.weeks.some((week) =>
        week.probs.some((prob) => {
          // Search query check
          if (q) {
            const matchesTitle = prob.n.toLowerCase().includes(q);
            const matchesTopic = prob.s?.toLowerCase().includes(q);
            const matchesPlatform = prob.lc?.toLowerCase().includes(q);
            if (!matchesTitle && !matchesTopic && !matchesPlatform) return false;
          }

          // Difficulty check
          if (difficultyFilter !== 'all' && prob.d !== difficultyFilter) {
            return false;
          }

          // Status check
          const isSolved = solved.has(prob.id);
          if (statusFilter === 'solved' && !isSolved) return false;
          if (statusFilter === 'unsolved' && isSolved) return false;

          return true;
        })
      );
    });
  }, [searchTerm, difficultyFilter, statusFilter, solved]);

  const allMonthsExpanded = useMemo(() => {
    return DSA_MONTHS.every((m) => !!expandedMonths[m.id]);
  }, [expandedMonths]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#080c16] text-white">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
        </div>
        <p className="mt-4 text-xs font-medium tracking-wide text-slate-400 font-mono">
          Loading DSA Roadmap...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080c16] text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-300">
      <Toaster position="bottom-right" richColors />

      {/* Sticky Modern Top Navigation */}
      <Navbar
        solvedCount={stats?.solvedCount ?? 0}
        totalProblems={stats?.totalProblems ?? 387}
        currentStreak={streak.currentStreak}
        dailyGoal={goal.goal}
        solvedToday={goal.solvedToday}
        onDataResetOrImport={() => applyMetrics(readLocalMetrics())}
      />

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
        {/* Hero Section */}
        <section className="text-center space-y-3 pt-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Master 387 Curated Data Structures & Algorithms Problems</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            DSA Preparation{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Roadmap & Tracker
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-400 font-normal">
            Build unshakeable problem-solving intuition across 4 structured parts and 19 comprehensive sections. Track your daily consistency, monitor key metrics, and prepare for top-tier technical interviews.
          </p>
        </section>

        {/* KPI Stats Overview */}
        {stats && (
          <section aria-label="Curriculum Statistics">
            <StatsCard stats={stats} />
          </section>
        )}

        {/* Daily Goal, Streak & Weekly Velocity Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4.5" aria-label="Goals and Streaks">
          <DailyGoalCard
            goal={goal.goal}
            solvedToday={goal.solvedToday}
            onGoalChange={handleGoalChange}
          />
          <StreakCard current={streak.currentStreak} best={streak.bestStreak} />
        </section>

        {/* Weekly Velocity Chart */}
        {weeklyData && (
          <section aria-label="Weekly Activity Chart">
            <WeeklyAnalytics data={weeklyData} />
          </section>
        )}

        {/* Search & Filter Toolbar */}
        <section aria-label="Problem Search and Filters">
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            difficultyFilter={difficultyFilter}
            onDifficultyChange={setDifficultyFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            onExpandAll={expandAllMonths}
            onCollapseAll={collapseAllMonths}
            allExpanded={allMonthsExpanded}
            onRandomProblem={handleRandomProblem}
            counts={problemCounts}
          />
        </section>

        {/* Month Cards Curriculum List */}
        <section className="space-y-4" aria-label="Months Curriculum">
          {filteredMonths.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0c1220]/60 p-12 text-center backdrop-blur-xl">
              <AlertCircle className="h-10 w-10 text-slate-500 mb-3" />
              <h3 className="text-base font-bold text-white">No matching problems found</h3>
              <p className="mt-1 text-xs text-slate-400 max-w-sm">
                Try adjusting your search query, difficulty, or status filters to view problems.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setDifficultyFilter('all');
                  setStatusFilter('all');
                }}
                className="mt-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            filteredMonths.map((month) => (
              <div key={month.id} id={`month-${month.id}`}>
                <MonthCard
                  month={month}
                  isExpanded={!!expandedMonths[month.id]}
                  onToggleExpand={() => toggleMonth(month.id)}
                  solved={solved}
                  onToggleProblem={handleToggleProblem}
                  difficultyFilter={difficultyFilter}
                  statusFilter={statusFilter}
                  searchTerm={searchTerm}
                />
              </div>
            ))
          )}
        </section>
      </main>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0e1526]/90 text-cyan-400 shadow-xl backdrop-blur-xl hover:bg-white/10 transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/[0.08] bg-[#060a12] py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} DSA Quest. Placement Preparation System.</p>
          <p className="flex items-center gap-1">
            <span>Built for developers aiming for top engineering roles.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}