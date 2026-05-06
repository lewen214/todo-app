import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Todo, FilterStatus, SortOrder, Priority } from '../types/todo';

const STORAGE_KEY = 'todo-app-data';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed: unknown[] = JSON.parse(data);
    return parsed.map((t: any) => ({
      id: t.id,
      text: t.text,
      completed: t.completed ?? false,
      priority: t.priority ?? 'medium',
      dueDate: t.dueDate ?? null,
      createdAt: t.createdAt ?? Date.now(),
    }));
  } catch {
    return [];
  }
}

function saveTodos(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

const priorityWeight: Record<Priority, number> = { high: 3, medium: 2, low: 1 };

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOrder>('created');

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (text: string, priority: Priority = 'medium', dueDate: string | null = null) => {
    const newTodo: Todo = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      priority,
      dueDate,
      createdAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = useMemo(() => {
    let result = todos;

    if (filter === 'active') {
      result = result.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      result = result.filter(todo => todo.completed);
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      result = result.filter(todo => todo.text.toLowerCase().includes(query));
    }

    if (sort === 'priority-desc') {
      result = [...result].sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
    } else if (sort === 'priority-asc') {
      result = [...result].sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
    }
    // 'created' 保持默认顺序

    return result;
  }, [todos, filter, search, sort]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos]);

  const exportTodos = useCallback(() => {
    const blob = new Blob([JSON.stringify(todos, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `todos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [todos]);

  const importTodos = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported: any[] = JSON.parse(reader.result as string);
        const existingIds = new Set(todos.map(t => t.id));
        const valid: Todo[] = imported
          .filter(t => t.id && t.text && !existingIds.has(t.id))
          .map(t => ({
            id: t.id,
            text: String(t.text),
            completed: !!t.completed,
            priority: ['high', 'medium', 'low'].includes(t.priority) ? t.priority : 'medium',
            dueDate: t.dueDate ?? null,
            createdAt: t.createdAt ?? Date.now(),
          }));
        if (valid.length > 0) {
          setTodos(prev => [...prev, ...valid]);
        }
      } catch {
        // 解析失败静默忽略
      }
    };
    reader.readAsText(file);
  }, [todos]);

  return {
    todos: filteredTodos,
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
  };
}
