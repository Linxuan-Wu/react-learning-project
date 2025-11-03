// 工具函数模块 - 通用逻辑
export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};

export const calculatePercentage = (part: number, total: number): number => {
  return total === 0 ? 0 : Math.round((part / total) * 100);
};

// 扩展：本地存储工具
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Failed to save to localStorage:', error);
    }
  },
  
  remove: (key: string): void => {
    localStorage.removeItem(key);
  }
};

// 扩展：API工具
export const apiUtils = {
  createQueryString: (params: Record<string, string>): string => {
    return new URLSearchParams(params).toString();
  },
  
  handleApiError: (error: unknown): string => {
    if (typeof error === 'object' && error !== null && 'response' in error) {
      const responseError = error as { response?: { data?: { message?: string } } };
      if (responseError.response?.data?.message) {
        return responseError.response.data.message;
      }
    }
    return 'An unexpected error occurred';
  }
};