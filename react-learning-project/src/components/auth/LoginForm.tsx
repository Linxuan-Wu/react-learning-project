// 登录表单组件
import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { validateLoginForm } from '../../utils/validation';
import type { LoginCredentials, FormErrors } from '../../types/auth.types';

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => void;
  loading?: boolean;
  error?: string;
}

function LoginForm({ onSubmit, loading = false, error }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    const validation = validateLoginForm(email, password);
    setErrors(validation.errors);
    
    if (validation.isValid) {
      onSubmit({ email, password });
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '2rem auto',
      padding: '2rem',
      border: '1px solid #ddd',
      borderRadius: '8px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        用户登录
      </h2>
      
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '0.75rem',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <Input
          type="email"
          label="邮箱"
          placeholder="请输入邮箱"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        
        <Input
          type="password"
          label="密码"
          placeholder="请输入密码"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <Button 
            type="submit" 
            loading={loading}
            disabled={loading}
          >
            登录
          </Button>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;