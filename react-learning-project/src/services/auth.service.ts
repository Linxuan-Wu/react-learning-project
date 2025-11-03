// 认证相关的API服务
import type { LoginCredentials, LoginResponse, User } from '../types/auth.types';

// 模拟API调用 - 实际项目中这里会是真正的API请求
export const authService = {
  // 登录
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    // 模拟网络延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 模拟登录验证
    if (credentials.email === 'user@example.com' && credentials.password === '123456') {
      const mockUser: User = {
        id: '1',
        username: '测试用户',
        email: credentials.email,
        avatar: 'https://via.placeholder.com/40'
      };
      
      const mockToken = 'mock_jwt_token_12345';
      
      // 保存到本地存储
      localStorage.setItem('auth_token', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return {
        user: mockUser,
        token: mockToken
      };
    } else {
      throw new Error('邮箱或密码错误');
    }
  },

  // 登出
  logout: async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  // 获取当前用户
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // 检查是否已登录
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('auth_token');
  }
};