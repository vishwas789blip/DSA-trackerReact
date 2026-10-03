import { Search, X, Shuffle, ChevronsUpDown } from 'lucide-react';

export type DifficultyFilter = 'all' | 'easy' | 'med' | 'hard';
export type StatusFilter = 'all' | 'unsolved' | 'solved';

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  difficultyFilter: DifficultyFilter;
  onDifficultyChange: (d: DifficultyFilter) => void;
  statusFilter: StatusFilter;
  onStatusChange: (s: StatusFilter) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  allExpanded: boolean;
  onRandomProblem: () => void;
  counts: {
    total: number;
    easy: number;
    med: number;
    hard: number;
  };
}

export function FilterBar({
  searchTerm,
  onSearchChange,
  difficultyFilter,
  onDifficultyChange,
  statusFilter,
  onStatusChange,
  onExpandAll,
  onCollapseAll,
  allExpanded,
  onRandomProblem,
  counts,
}: FilterBarProps) {
  const hasActiveFilters = searchTerm !== '' || difficultyFilter !== 'all' || statusFilter !== 'all';

  const clearAllFilters = () => {
    onSearchChange('');
    onDifficultyChange('all');
    onStatusChange('all');
  };

  return (
    <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#0c1220]/75 p-4 backdrop-blur-xl">
      {/* Search Input and Action Buttons */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input
            type="text"
            placeholder="Search problems by title, topic, platform, or week..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#080c16]/80 pl-10 pr-9 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-all font-sans"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          {/* Pick Random Unsolved */}
          <button
            onClick={onRandomProblem}
            title="Pick a random unsolved problem"
            className="flex items-center gap-1.5 rounded-xl border border-purple-500/25 bg-purple-500/10 px-3 py-2 text-xs font-semibold text-purple-300 hover:bg-purple-500/20 hover:border-purple-500/40 transition-colors shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Random Unsolved</span>
          </button>

          {/* Expand/Collapse All */}
          <button
            onClick={allExpanded ? onCollapseAll : onExpandAll}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors shrink-0"
          >
            <ChevronsUpDown className="h-3.5 w-3.5" />
            <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
          </button>

          {/* Reset Filters button if any filter is active */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-2.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/5">
        {/* Difficulty Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1 hidden sm:inline">
            Difficulty:
          </span>

          <button
            onClick={() => onDifficultyChange('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              difficultyFilter === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            All <span className="font-mono text-[10px] opacity-70">({counts.total})</span>
          </button>

          <button
            onClick={() => onDifficultyChange('easy')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              difficultyFilter === 'easy'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-emerald-300'
            }`}
          >
            Easy <span className="font-mono text-[10px] opacity-70">({counts.easy})</span>
          </button>

          <button
            onClick={() => onDifficultyChange('med')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              difficultyFilter === 'med'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-amber-300'
            }`}
          >
            Medium <span className="font-mono text-[10px] opacity-70">({counts.med})</span>
          </button>

          <button
            onClick={() => onDifficultyChange('hard')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              difficultyFilter === 'hard'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-rose-300'
            }`}
          >
            Hard <span className="font-mono text-[10px] opacity-70">({counts.hard})</span>
          </button>
        </div>

        {/* Status Pills */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1 hidden sm:inline">
            Status:
          </span>

          <button
            onClick={() => onStatusChange('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              statusFilter === 'all'
                ? 'bg-white/10 text-white border border-white/20'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            All
          </button>

          <button
            onClick={() => onStatusChange('unsolved')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              statusFilter === 'unsolved'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-amber-300'
            }`}
          >
            Unsolved
          </button>

          <button
            onClick={() => onStatusChange('solved')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
              statusFilter === 'solved'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:bg-white/5 hover:text-emerald-300'
            }`}
          >
            Solved
          </button>
        </div>
      </div>
    </div>
  );
}
