import { useState, useEffect, useCallback, useRef } from 'react';

import { supabase } from '@/lib/supabase';
import { computeStats, type TrackerStats } from '@/lib/stats';
import { updateStreak } from '@/lib/streak';
import { syncDailyGoal } from '@/lib/dailyGoal';
import { syncTodayCount, getTodaySolvedCount } from '@/lib/progressHistory';
import { saveSolvedProblems, getSolvedProblems } from '@/lib/localBackup';
import { DSA_MONTHS } from '@/lib/dsa-problems';

const USER_ID = 'default-user';

const ALL_PROBLEM_IDS = DSA_MONTHS.flatMap((m) =>
  m.weeks.flatMap((w) => w.probs.map((p) => p.id))
);

async function fetchSolvedFromSupabase(): Promise<Set<string>> {
  const { data, error } = await supabase
    .from('user_progress')
    .select('solved')
    .eq('user_id', USER_ID)
    .single();

  if (error || !data) {
    return new Set();
  }

  return new Set<string>(data.solved ?? []);
}

async function persistProblemToggle(
  problemId: string,
  isAdding: boolean
): Promise<Set<string>> {
  const { data: existing } = await supabase
    .from('user_progress')
    .select('solved')
    .eq('user_id', USER_ID)
    .single();

  const currentSolved: string[] = existing?.solved ?? [];

  const updatedSolved = isAdding
    ? [...new Set([...currentSolved, problemId])]
    : currentSolved.filter((id) => id !== problemId);

  const { error } = await supabase
    .from('user_progress')
    .upsert({ user_id: USER_ID, solved: updatedSolved }, { onConflict: 'user_id' });

  if (error) {
    throw new Error(error.message);
  }

  return new Set<string>(updatedSolved);
}

export function useTrackerData() {
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<TrackerStats | null>(null);
  const [loading, setLoading] = useState(true);

  const solvedRef = useRef<Set<string>>(new Set());

  const refreshStats = useCallback((solvedSet: Set<string>) => {
    setStats(computeStats(solvedSet));
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const localSolved = getSolvedProblems();
        if (localSolved.size > 0) {
          setSolved(localSolved);
          solvedRef.current = localSolved;
          refreshStats(localSolved);
        }

        const serverSolved = await fetchSolvedFromSupabase();

        setSolved(serverSolved);
        solvedRef.current = serverSolved;
        saveSolvedProblems(serverSolved);
        refreshStats(serverSolved);
      } catch (err) {
        console.error('Offline mode active:', err);
        const backup = getSolvedProblems();
        setSolved(backup);
        solvedRef.current = backup;
        refreshStats(backup);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [refreshStats]);

  const syncMetrics = useCallback((solvedSet: Set<string>) => {
    syncTodayCount(solvedSet, ALL_PROBLEM_IDS);
    syncDailyGoal(getTodaySolvedCount());
  }, []);

  const toggleProblem = useCallback(
    async (problemId: string) => {
      const adding = !solvedRef.current.has(problemId);

      const updated = new Set(solvedRef.current);
      if (adding) updated.add(problemId);
      else updated.delete(problemId);

      solvedRef.current = updated;
      setSolved(updated);
      saveSolvedProblems(updated);
      syncMetrics(updated);
      refreshStats(updated);

      if (adding) updateStreak();

      try {
        const latest = await persistProblemToggle(problemId, adding);

        solvedRef.current = latest;
        setSolved(latest);
        saveSolvedProblems(latest);
        syncMetrics(latest);
        refreshStats(latest);
      } catch (err) {
        console.error('Sync failed, rolling back:', err);

        const rolledBack = new Set(solvedRef.current);
        if (adding) rolledBack.delete(problemId);
        else rolledBack.add(problemId);

        solvedRef.current = rolledBack;
        setSolved(rolledBack);
        saveSolvedProblems(rolledBack);
        syncMetrics(rolledBack);
        refreshStats(rolledBack);
      }
    },
    [refreshStats, syncMetrics]
  );

  return { solved, stats, loading, toggleProblem };
}
