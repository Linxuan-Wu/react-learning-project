// 表单验证工具函数
export const validateEmail = (email: string): string | null => {
  if (!email) {
    return '邮箱不能为空';
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return '请输入有效的邮箱地址';
  }
  
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return '密码不能为空';
  }
  
  if (password.length < 6) {
    return '密码至少需要6个字符';
  }
  
  return null;
};

// 验证整个登录表单
export const validateLoginForm = (email: string, password: string) => {
  const errors: { email?: string; password?: string } = {};
  
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  
  return {
    errors,
    isValid: !emailError && !passwordError
  };
};