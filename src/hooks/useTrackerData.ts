import { useState, useEffect, useCallback, useRef } from 'react';

import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { computeStats, type TrackerStats } from '@/lib/stats';
import { updateStreak, recalculateStreak } from '@/lib/streak';
import { syncDailyGoal } from '@/lib/dailyGoal';
import {
  recordProblemDate,
  removeProblemDate,
  syncSolvedDates,
  getTodaySolvedCount,
  getProgressHistory,
} from '@/lib/progressHistory';
import { saveSolvedProblems, getSolvedProblems } from '@/lib/localBackup';

const USER_ID = 'default-user';

async function fetchSolvedFromSupabase(): Promise<Set<string> | null> {
  if (!supabase || !isSupabaseConfigured) return null;

  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('solved')
      .eq('user_id', USER_ID)
      .single();

    if (error) {
      // PGRST116 indicates no record exists yet for this user in Supabase
      if (error.code === 'PGRST116') {
        return new Set();
      }
      console.warn('Supabase fetch returned error:', error.message);
      return null;
    }

    return new Set<string>(data?.solved ?? []);
  } catch (err) {
    console.warn('Supabase connection failed (using offline mode):', err);
    return null;
  }
}

async function persistProblemToggle(
  allSolved: Set<string>
): Promise<void> {
  if (!supabase || !isSupabaseConfigured) return;

  const solvedArray = Array.from(allSolved);

  const { error } = await supabase
    .from('user_progress')
    .upsert({ user_id: USER_ID, solved: solvedArray }, { onConflict: 'user_id' });

  if (error) {
    throw new Error(error.message);
  }
}

export function useTrackerData() {
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<TrackerStats | null>(null);
  const [loading, setLoading] = useState(true);

  const solvedRef = useRef<Set<string>>(new Set());

  const refreshStats = useCallback((solvedSet: Set<string>) => {
    setStats(computeStats(solvedSet));
  }, []);

  const syncMetrics = useCallback((solvedSet: Set<string>) => {
    syncSolvedDates(solvedSet);
    const todayCount = getTodaySolvedCount();
    syncDailyGoal(todayCount);
  }, []);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // 1. Immediately hydrate from localStorage for zero-latency load
        const localSolved = getSolvedProblems();
        solvedRef.current = localSolved;
        setSolved(localSolved);
        syncMetrics(localSolved);
        refreshStats(localSolved);

        // 2. Fetch from Supabase in the background if configured
        const serverSolved = await fetchSolvedFromSupabase();

        if (serverSolved !== null) {
          // If remote is empty but local has items, seed remote with local data
          if (serverSolved.size === 0 && localSolved.size > 0) {
            persistProblemToggle(localSolved).catch((err) => {
              console.warn('Failed to seed remote Supabase with local data:', err);
            });
          } else if (serverSolved.size > 0) {
            // Merge local and remote data so no solved problems are lost
            const merged = new Set([...localSolved, ...serverSolved]);
            solvedRef.current = merged;
            setSolved(merged);
            saveSolvedProblems(merged);
            syncMetrics(merged);
            refreshStats(merged);

            // If local had extra items, sync the merged set back to remote
            if (merged.size > serverSolved.size) {
              persistProblemToggle(merged).catch((err) => {
                console.warn('Failed to sync merged progress to Supabase:', err);
              });
            }
          }
        }
      } catch (err) {
        console.error('Data initialization error, using local backup:', err);
        const backup = getSolvedProblems();
        solvedRef.current = backup;
        setSolved(backup);
        syncMetrics(backup);
        refreshStats(backup);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [refreshStats, syncMetrics]);

  const toggleProblem = useCallback(
    async (problemId: string) => {
      const adding = !solvedRef.current.has(problemId);

      const updated = new Set(solvedRef.current);
      if (adding) updated.add(problemId);
      else updated.delete(problemId);

      // Update in-memory state and local storage immediately
      solvedRef.current = updated;
      setSolved(updated);
      saveSolvedProblems(updated);

      // Update date history and streak
      if (adding) {
        recordProblemDate(problemId);
        updateStreak();
      } else {
        removeProblemDate(problemId);
        recalculateStreak(getProgressHistory());
      }

      // Sync daily goal with today's count
      const todayCount = getTodaySolvedCount();
      syncDailyGoal(todayCount);
      refreshStats(updated);

      // Attempt remote sync without blocking UI or rolling back on network failure
      try {
        await persistProblemToggle(updated);
      } catch (err) {
        console.warn('Supabase remote sync failed (saved locally):', err);
      }
    },
    [refreshStats]
  );

  return { solved, stats, loading, toggleProblem };
}
