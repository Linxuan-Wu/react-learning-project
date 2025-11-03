// localStorage 工具函数
import type { Todo, StoredTodos } from '../types/todo.types';

const STORAGE_VERSION = '1.0';

// 生成用户专用的storage key
const getStorageKey = (userId: string): string => {
  return `todos_${userId}`;
};

// 从localStorage读取待办事项
export const loadTodosFromStorage = (userId: string): Todo[] => {
  try {
    const key = getStorageKey(userId);
    const data = localStorage.getItem(key);
    
    if (!data) {
      return [];
    }

    const parsedData: StoredTodos = JSON.parse(data);
    
    // 检查数据版本，如果版本不匹配可以进行数据迁移
    if (parsedData.version !== STORAGE_VERSION) {
      console.warn('Todo data version mismatch, using empty list');
      return [];
    }

    return parsedData.todos || [];
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
    return [];
  }
};

// 保存待办事项到localStorage
export const saveTodosToStorage = (userId: string, todos: Todo[]): boolean => {
  try {
    const key = getStorageKey(userId);
    const dataToStore: StoredTodos = {
      version: STORAGE_VERSION,
      todos,
      lastUpdated: new Date().toISOString()
    };

    localStorage.setItem(key, JSON.stringify(dataToStore));
    return true;
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
    return false;
  }
};

// 清除用户的待办事项数据
export const clearTodosFromStorage = (userId: string): boolean => {
  try {
    const key = getStorageKey(userId);
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Failed to clear todos from localStorage:', error);
    return false;
  }
};

// 检查localStorage是否可用
export const isLocalStorageAvailable = (): boolean => {
  try {
    const testKey = '__localStorage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

// 生成唯一ID
export const generateTodoId = (): string => {
  return `todo_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
};