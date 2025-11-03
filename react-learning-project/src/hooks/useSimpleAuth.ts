// 简化版认证Hook
import { useState } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
}

export function useSimpleAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    // 模拟API调用
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (email === 'user@example.com' && password === '123456') {
        const mockUser: User = {
          id: '1',
          username: '测试用户',
          email: email
        };
        setUser(mockUser);
      } else {
        throw new Error('邮箱或密码错误');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout
  };
}