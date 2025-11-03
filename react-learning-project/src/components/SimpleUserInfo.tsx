
interface User {
  id: string;
  username: string;
  email: string;
}

interface SimpleUserInfoProps {
  user: User;
  onLogout: () => void;
}

function SimpleUserInfo({ user, onLogout }: SimpleUserInfoProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem',
      backgroundColor: '#e8f5e8',
      borderRadius: '8px',
      margin: '1rem 0'
    }}>
      <div>
        <h3 style={{ margin: '0 0 0.25rem 0' }}>
          欢迎，{user.username}！
        </h3>
        <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
          {user.email}
        </p>
      </div>
      
      <button 
        onClick={onLogout}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        登出
      </button>
    </div>
  );
}

export default SimpleUserInfo;