import { DSA_MONTHS } from '@/lib/dsa-problems';

export interface MonthStat {
  id: string;
  name: string;
  total: number;
  solved: number;
  percentage: number;
}

export interface TrackerStats {
  totalProblems: number;
  solvedCount: number;
  percentage: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  monthStats: MonthStat[];
}

export function computeStats(solved: Set<string>): TrackerStats {
  const allProblems = DSA_MONTHS.flatMap((month) =>
    month.weeks.flatMap((week) => week.probs)
  );

  const totalProblems = allProblems.length;
  const solvedCount = solved.size;
  const percentage =
    totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 100) : 0;

  const easyProblems = allProblems.filter((p) => p.d === 'easy');
  const mediumProblems = allProblems.filter((p) => p.d === 'med');
  const hardProblems = allProblems.filter((p) => p.d === 'hard');

  const easySolved = easyProblems.filter((p) => solved.has(p.id)).length;
  const mediumSolved = mediumProblems.filter((p) => solved.has(p.id)).length;
  const hardSolved = hardProblems.filter((p) => solved.has(p.id)).length;

  const monthStats = DSA_MONTHS.map((month) => {
    const monthProblems = month.weeks.flatMap((w) => w.probs);
    const monthSolved = monthProblems.filter((p) => solved.has(p.id)).length;

    return {
      id: month.id,
      name: month.name,
      total: monthProblems.length,
      solved: monthSolved,
      percentage:
        monthProblems.length > 0
          ? Math.round((monthSolved / monthProblems.length) * 100)
          : 0,
    };
  });

  return {
    totalProblems,
    solvedCount,
    percentage,
    easySolved,
    easyTotal: easyProblems.length,
    mediumSolved,
    mediumTotal: mediumProblems.length,
    hardSolved,
    hardTotal: hardProblems.length,
    monthStats,
  };
}
