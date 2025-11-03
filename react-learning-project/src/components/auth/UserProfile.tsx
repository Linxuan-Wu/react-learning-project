// 用户信息显示组件
import type { User } from '../../types/auth.types';
import Button from '../ui/Button';

interface UserProfileProps {
  user: User;
  onLogout: () => void;
  loading?: boolean;
}

function UserProfile({ user, onLogout, loading = false }: UserProfileProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: '#e8f5e8',
      borderRadius: '8px',
      margin: '1rem 0'
    }}>
      {user.avatar && (
        <img 
          src={user.avatar} 
          alt={user.username}
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%'
          }}
        />
      )}
      
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0 0 0.25rem 0' }}>
          欢迎，{user.username}！
        </h3>
        <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
          {user.email}
        </p>
      </div>
      
      <Button 
        variant="secondary" 
        onClick={onLogout}
        loading={loading}
      >
        登出
      </Button>
    </div>
  );
}

export default UserProfile;