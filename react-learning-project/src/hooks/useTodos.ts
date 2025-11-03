// 待办事项状态管理Hook
import { useState, useEffect, useMemo } from 'react';
import type { Todo, FilterType } from '../types/todo.types';
import { 
  loadTodosFromStorage, 
  saveTodosToStorage, 
  generateTodoId,
  isLocalStorageAvailable 
} from '../utils/localStorage.utils';

interface UseTodosProps {
  userId: string;
}

export function useTodos({ userId }: UseTodosProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 初始化：从localStorage加载数据
  useEffect(() => {
    if (!userId) {
      setIsLoading(false);
      return;
    }

    try {
      if (!isLocalStorageAvailable()) {
        setError('本地存储不可用，数据将无法保存');
        setIsLoading(false);
        return;
      }

      const loadedTodos = loadTodosFromStorage(userId);
      setTodos(loadedTodos);
      setError(null);
    } catch (err) {
      setError('加载待办事项失败');
      console.error('Failed to load todos:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // 保存数据到localStorage（防抖处理）
  useEffect(() => {
    if (!userId || isLoading) return;

    const timeoutId = setTimeout(() => {
      const success = saveTodosToStorage(userId, todos);
      if (!success) {
        setError('保存失败，请检查存储空间');
      }
    }, 500); // 500ms防抖

    return () => clearTimeout(timeoutId);
  }, [todos, userId, isLoading]);

  // 添加新待办事项
  const addTodo = (text: string) => {
    if (!text.trim()) {
      setError('待办事项内容不能为空');
      return;
    }

    if (text.length > 200) {
      setError('待办事项内容不能超过200个字符');
      return;
    }

    const newTodo: Todo = {
      id: generateTodoId(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      userId
    };

    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setError(null);
  };

  // 切换完成状态
  const toggleTodo = (id: string) => {
    setTodos(prevTodos => 
      prevTodos.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // 删除待办事项
  const deleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // 清除所有已完成的待办事项
  const clearCompleted = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  };

  // 计算统计信息
  const todoCount = useMemo(() => {
    const all = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = all - completed;

    return { all, active, completed };
  }, [todos]);

  // 根据过滤器筛选待办事项
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  // 清除错误信息
  const clearError = () => {
    setError(null);
  };

  return {
    // 状态
    todos: filteredTodos,
    filter,
    isLoading,
    error,
    todoCount,
    
    // 操作函数
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    clearError
  };
}