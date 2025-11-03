// 类型定义模块 - 统一管理数据结构
export interface CounterProps {
  count: number;
  onIncrement: () => void;
  label: string;
}

export interface CounterState {
  counter1: number;
  counter2: number;
  totalClicks: number;
}

// 扩展：更复杂的类型定义
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ApiResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
}