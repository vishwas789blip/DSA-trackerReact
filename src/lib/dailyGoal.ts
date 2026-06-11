export interface DailyGoalData {
  goal: number;
  solvedToday: number;
  lastDate: string | null; // "YYYY-MM-DD" in local time
}

// ─── Constants ────────────────────────────────────────────────────────────────

const KEY          = 'dsa-daily-goal';
const DEFAULT_GOAL = 5;

// ─── Private helpers ──────────────────────────────────────────────────────────

/** Returns today's date as "YYYY-MM-DD" in the user's local timezone. */
function todayString(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultData(): DailyGoalData {
  return { goal: DEFAULT_GOAL, solvedToday: 0, lastDate: null };
}

function isValidGoalData(obj: unknown): obj is DailyGoalData {
  if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) return false;
  const o = obj as Record<string, unknown>;
  return (
    typeof o.goal === 'number' && Number.isFinite(o.goal) && o.goal > 0 &&
    typeof o.solvedToday === 'number' && Number.isFinite(o.solvedToday) && o.solvedToday >= 0 &&
    (o.lastDate === null || typeof o.lastDate === 'string')
  );
}

function persist(data: DailyGoalData): void {
  localStorage.setItem(KEY, JSON.stringify(data));
}

/**
 * Reads raw data from localStorage and resets `solvedToday` to 0 if
 * `lastDate` is not today (i.e. midnight has passed since last session).
 * Does NOT write back — callers persist when they have a final value.
 */
function readWithReset(): DailyGoalData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultData();

    const parsed: unknown = JSON.parse(raw);
    if (!isValidGoalData(parsed)) return defaultData();

    const today = todayString();

    // New day → reset daily count and update lastDate
    if (parsed.lastDate !== today) {
      const reset: DailyGoalData = { goal: parsed.goal, solvedToday: 0, lastDate: today };
      persist(reset);
      return reset;
    }

    return parsed;
  } catch {
    return defaultData();
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Returns current daily goal data.
 * Automatically resets `solvedToday` to 0 if a new calendar day has started.
 */
export function getDailyGoal(): DailyGoalData {
  if (typeof window === 'undefined') return defaultData();
  return readWithReset();
}

/**
 * Updates the daily goal target (e.g. user changes goal from 5 → 8).
 * Preserves today's solved count.
 */
export function setDailyGoal(goal: number): DailyGoalData {
  if (typeof window === 'undefined') return defaultData();
  if (!Number.isFinite(goal) || goal <= 0) {
    throw new RangeError(`goal must be a positive finite number, got: ${goal}`);
  }

  const current = readWithReset();
  const updated: DailyGoalData = { ...current, goal };
  persist(updated);
  return updated;
}

/**
 * Syncs today's solved count directly from the solved Set.
 * Call this whenever the user checks or unchecks a problem.
 * Safe for both increment and decrement — no drift possible.
 */
export function syncDailyGoal(solvedTodayCount: number): DailyGoalData {
  if (typeof window === 'undefined') return defaultData();
  if (!Number.isFinite(solvedTodayCount) || solvedTodayCount < 0) {
    throw new RangeError(`solvedTodayCount must be a non-negative finite number, got: ${solvedTodayCount}`);
  }

  const current = readWithReset();
  const updated: DailyGoalData = {
    goal:        current.goal,
    solvedToday: solvedTodayCount,
    lastDate:    todayString(),
  };

  persist(updated);
  return updated;
}