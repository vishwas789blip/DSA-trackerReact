export interface DailyProgress {
  date: string;
  solved: number;
}

export type ProgressHistory = Record<string, number>;

const STORAGE_KEY = 'dsa-progress-history';
const DATES_KEY = 'dsa-problem-dates';

export function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(dateStr: string): Date {
  return new Date(`${dateStr}T00:00:00`);
}

function isValidHistory(obj: unknown): obj is ProgressHistory {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) return false;
  return Object.values(obj).every((v) => typeof v === 'number' && Number.isFinite(v));
}

function isValidDates(obj: unknown): obj is Record<string, string> {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) return false;
  return Object.values(obj).every((v) => typeof v === 'string');
}

export function getProgressHistory(): ProgressHistory {
  if (typeof window === 'undefined') return {};
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    const parsed: unknown = JSON.parse(saved);
    return isValidHistory(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgressHistory(history: ProgressHistory): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function getProblemDates(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const saved = localStorage.getItem(DATES_KEY);
    if (!saved) return {};
    const parsed: unknown = JSON.parse(saved);
    return isValidDates(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProblemDates(dates: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DATES_KEY, JSON.stringify(dates));
}

/**
 * Recomputes history from recorded problem dates, preserving any historical dates.
 */
function refreshHistoryFromDates(dates: Record<string, string>): ProgressHistory {
  const history = getProgressHistory();
  const countsByDate: Record<string, number> = {};

  for (const date of Object.values(dates)) {
    countsByDate[date] = (countsByDate[date] ?? 0) + 1;
  }

  // Update counts for all dates found in dates mapping
  for (const [date, count] of Object.entries(countsByDate)) {
    history[date] = count;
  }

  // If today had problems solved that were all removed, ensure today is 0
  const today = toLocalDateString(new Date());
  if (!(today in countsByDate)) {
    history[today] = 0;
  }

  saveProgressHistory(history);
  return history;
}

/**
 * Records that a problem was solved on a specific date (defaults to today).
 */
export function recordProblemDate(problemId: string, dateStr?: string): void {
  const dates = getProblemDates();
  const targetDate = dateStr ?? toLocalDateString(new Date());
  dates[problemId] = targetDate;
  saveProblemDates(dates);
  refreshHistoryFromDates(dates);
}

/**
 * Removes the solved date record when a problem is unchecked.
 */
export function removeProblemDate(problemId: string): void {
  const dates = getProblemDates();
  if (problemId in dates) {
    const targetDate = dates[problemId];
    delete dates[problemId];
    saveProblemDates(dates);

    const history = getProgressHistory();
    const count = Object.values(dates).filter((d) => d === targetDate).length;
    history[targetDate] = count;
    saveProgressHistory(history);
  }
}

/**
 * Syncs the problem-date mapping with the actual solved set.
 * Any problem in solvedSet without a date gets assigned today's date.
 * Any problem in dates not in solvedSet gets removed.
 */
export function syncSolvedDates(solvedSet: Set<string>): void {
  const dates = getProblemDates();
  const today = toLocalDateString(new Date());
  let modified = false;

  for (const id of solvedSet) {
    if (!dates[id]) {
      dates[id] = today;
      modified = true;
    }
  }

  for (const id of Object.keys(dates)) {
    if (!solvedSet.has(id)) {
      delete dates[id];
      modified = true;
    }
  }

  if (modified) {
    saveProblemDates(dates);
  }
  refreshHistoryFromDates(dates);
}

/**
 * Backward compatibility wrapper: syncs solved set with problem dates.
 */
export function syncTodayCount(solvedSet: Set<string>, _allProblemIds?: string[]): void {
  syncSolvedDates(solvedSet);
}

/**
 * Returns how many problems were solved today.
 */
export function getTodaySolvedCount(): number {
  const today = toLocalDateString(new Date());
  const dates = getProblemDates();
  const countFromDates = Object.values(dates).filter((d) => d === today).length;
  if (countFromDates > 0) return countFromDates;

  // Fallback to history entry
  return getProgressHistory()[today] ?? 0;
}

export function getThisWeekSolved(): number {
  const history = getProgressHistory();
  const now = new Date();
  let total = 0;

  for (let i = 0; i < 7; i++) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    total += history[toLocalDateString(date)] ?? 0;
  }

  return total;
}

export function getThisMonthSolved(): number {
  const history = getProgressHistory();
  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  let total = 0;

  for (const [date, count] of Object.entries(history)) {
    const d = parseLocalDate(date);
    if (d.getMonth() === thisMonth && d.getFullYear() === thisYear) {
      total += count;
    }
  }

  return total;
}

export function getBestDay(): number | null {
  const values = Object.values(getProgressHistory());
  if (values.length === 0) return null;
  const max = Math.max(...values);
  return max > 0 ? max : null;
}