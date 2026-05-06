import type { Todo, Priority } from '../types/todo';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  high: { label: '高', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  medium: { label: '中', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  low: { label: '低', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
};

function isOverdue(dueDate: string): boolean {
  const today = new Date().toISOString().slice(0, 10);
  return dueDate < today;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const { label, color } = priorityConfig[todo.priority];
  const overdue = todo.dueDate && !todo.completed && isOverdue(todo.dueDate);

  return (
    <li className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 group hover:shadow-md transition-all">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 cursor-pointer shrink-0"
      />
      <div className="flex-1 text-left min-w-0">
        <span
          className={`block transition-colors ${
            todo.completed
              ? 'line-through text-gray-400 dark:text-gray-500'
              : 'text-gray-900 dark:text-gray-100'
          }`}
        >
          {todo.text}
        </span>
        {todo.dueDate && (
          <span
            className={`text-xs ${
              overdue
                ? 'text-red-500 font-medium'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {overdue ? '已过期 ' : '到期 '}
            {todo.dueDate}
          </span>
        )}
      </div>
      <span className={`px-2 py-0.5 rounded text-xs font-medium shrink-0 ${color}`}>
        {label}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="px-2 py-1 rounded text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all"
      >
        删除
      </button>
    </li>
  );
}
