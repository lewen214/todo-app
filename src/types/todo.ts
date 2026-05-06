export type Priority = 'high' | 'medium' | 'low';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  createdAt: number;
}

export type FilterStatus = 'all' | 'active' | 'completed';
export type SortOrder = 'created' | 'priority-asc' | 'priority-desc';
