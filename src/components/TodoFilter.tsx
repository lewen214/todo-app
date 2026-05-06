import type { FilterStatus, SortOrder } from '../types/todo';

interface Props {
  current: FilterStatus;
  onChange: (filter: FilterStatus) => void;
  sort: SortOrder;
  onSortChange: (sort: SortOrder) => void;
  stats: { total: number; active: number; completed: number };
}

const filters: { key: FilterStatus; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'active', label: '进行中' },
  { key: 'completed', label: '已完成' },
];

const sortOptions: { key: SortOrder; label: string }[] = [
  { key: 'created', label: '按创建时间' },
  { key: 'priority-desc', label: '优先级 高→低' },
  { key: 'priority-asc', label: '优先级 低→高' },
];

export function TodoFilter({ current, onChange, sort, onSortChange, stats }: Props) {
  const getCount = (key: FilterStatus) => {
    if (key === 'all') return stats.total;
    if (key === 'active') return stats.active;
    return stats.completed;
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
      <div className="flex gap-2">
        {filters.map(f => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              current === f.key
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {f.label}
            <span className="ml-1 text-xs opacity-75">({getCount(f.key)})</span>
          </button>
        ))}
      </div>
      <select
        value={sort}
        onChange={e => onSortChange(e.target.value as SortOrder)}
        className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        {sortOptions.map(s => (
          <option key={s.key} value={s.key}>{s.label}</option>
        ))}
      </select>
    </div>
  );
}
