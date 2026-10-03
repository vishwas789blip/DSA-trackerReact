import { getSolvedProblems, saveSolvedProblems } from './localBackup';
import { getProblemDates, saveProblemDates, syncSolvedDates, toLocalDateString } from './progressHistory';

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  solvedCount: number;
  solved: string[];
  problemDates?: Record<string, string>;
}

export function exportProgressJSON(): void {
  const solved = Array.from(getSolvedProblems());
  const problemDates = getProblemDates();

  const payload: BackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    solvedCount: solved.length,
    solved,
    problemDates,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dsa-progress-backup-${toLocalDateString(new Date())}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function importProgressJSON(file: File): Promise<{ count: number }> {
  const text = await file.text();
  const parsed = JSON.parse(text);

  let solvedList: string[] = [];
  let problemDates: Record<string, string> = {};

  if (Array.isArray(parsed)) {
    // Legacy array format
    solvedList = parsed.filter((id): id is string => typeof id === 'string');
  } else if (parsed && Array.isArray(parsed.solved)) {
    // New backup payload format
    solvedList = parsed.solved.filter((id: unknown): id is string => typeof id === 'string');
    if (parsed.problemDates && typeof parsed.problemDates === 'object') {
      problemDates = parsed.problemDates;
    }
  } else {
    throw new Error('Invalid backup file format');
  }

  const solvedSet = new Set(solvedList);
  saveSolvedProblems(solvedSet);

  if (Object.keys(problemDates).length > 0) {
    saveProblemDates(problemDates);
  }
  syncSolvedDates(solvedSet);

  return { count: solvedSet.size };
}

export function resetAllProgress(): void {
  localStorage.removeItem('dsa-solved-backup');
  localStorage.removeItem('dsa-problem-dates');
  localStorage.removeItem('dsa-progress-history');
  localStorage.removeItem('dsa-streak');
  localStorage.removeItem('dsa-daily-goal');
}
