import { useRef } from 'react';
import { useTodos } from '../hooks/useTodos';
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { TodoFilter } from '../components/TodoFilter';
import { SearchBar } from '../components/SearchBar';

export function Home() {
  const {
    todos,
    filter,
    setFilter,
    search,
    setSearch,
    sort,
    setSort,
    addTodo,
    deleteTodo,
    toggleTodo,
    stats,
    exportTodos,
    importTodos,
  } = useTodos();

  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          待办事项
        </h1>
        <div className="flex gap-2">
          <button
            onClick={exportTodos}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            导出
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            导入
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={e => {
              const file = e.target.files?.[0];
              if (file) importTodos(file);
              e.target.value = '';
            }}
          />
        </div>
      </div>

      <TodoForm onAdd={addTodo} />

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <TodoFilter
          current={filter}
          onChange={setFilter}
          sort={sort}
          onSortChange={setSort}
          stats={stats}
        />
        <div className="sm:w-48">
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />

      {stats.total > 0 && (
        <p className="text-center text-sm text-gray-400 dark:text-gray-500">
          共 {stats.total} 项，{stats.active} 项进行中，{stats.completed} 项已完成
        </p>
      )}
    </div>
  );
}
