// 待办事项相关的类型定义
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
  userId: string;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface TodoState {
  todos: Todo[];
  filter: FilterType;
  isLoading: boolean;
  error: string | null;
}

// 组件Props类型定义
export interface TodoInputProps {
  onAddTodo: (text: string) => void;
  disabled?: boolean;
}

export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  todoCount: {
    all: number;
    active: number;
    completed: number;
  };
}

export interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export interface TodoStatsProps {
  todoCount: {
    all: number;
    active: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

// 本地存储数据结构
export interface StoredTodos {
  version: string;
  todos: Todo[];
  lastUpdated: string;
}