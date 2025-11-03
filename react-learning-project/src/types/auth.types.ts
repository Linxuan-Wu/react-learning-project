// 认证相关的类型定义
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

// 表单验证相关
export interface FormErrors {
  email?: string;
  password?: string;
}