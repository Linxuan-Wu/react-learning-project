// 认证逻辑的自定义Hook
import { useState, useEffect } from 'react';
import type { AuthState, LoginCredentials } from '../types/auth.types';
import { authService } from '../services/auth.service';

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: false,
    isAuthenticated: false,
    error: null
  });

  // 初始化时检查用户登录状态
  useEffect(() => {
    const user = authService.getCurrentUser();
    const isAuthenticated = authService.isAuthenticated();
    
    setAuthState(prev => ({
      ...prev,
      user,
      isAuthenticated
    }));
  }, []);

  // 登录函数
  const login = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({
      ...prev,
      isLoading: true,
      error: null
    }));

    try {
      const response = await authService.login(credentials);
      
      setAuthState({
        user: response.user,
        isLoading: false,
        isAuthenticated: true,
        error: null
      });
      
      return response;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '登录失败';
      
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage
      }));
      
      throw error;
    }
  };

  // 登出函数
  const logout = async () => {
    setAuthState(prev => ({
      ...prev,
      isLoading: true
    }));

    try {
      await authService.logout();
      
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        error: null
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '登出失败';
      console.error('Logout error:', errorMessage);
      setAuthState(prev => ({
        ...prev,
        isLoading: false
      }));
    }
  };

  // 清除错误
  const clearError = () => {
    setAuthState(prev => ({
      ...prev,
      error: null
    }));
  };

  return {
    ...authState,
    login,
    logout,
    clearError
  };
}