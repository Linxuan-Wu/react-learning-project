import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SimpleLogin from './components/SimpleLogin'
import SimpleUserInfo from './components/SimpleUserInfo'
import SimpleTodo from './components/SimpleTodo'
import { useSimpleAuth } from './hooks/useSimpleAuth'

function App() {
  // 认证状态
  const { user, isAuthenticated, isLoading, error, login, logout } = useSimpleAuth();

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      
      <h1>React 学习项目 - 待办事项测试</h1>
      
      {/* 认证区域 */}
      {isAuthenticated && user ? (
        <SimpleUserInfo user={user} onLogout={logout} />
      ) : (
        <SimpleLogin onLogin={login} loading={isLoading} error={error || undefined} />
      )}

      {/* 测试页面 */}
      {isAuthenticated && user && (
        <SimpleTodo userId={user.id} />
      )}

      {/* 未登录时的提示 */}
      {!isAuthenticated && (
        <div style={{ 
          padding: '1rem', 
          textAlign: 'center', 
          backgroundColor: '#fff3cd',
          margin: '1rem 0',
          borderRadius: '8px'
        }}>
          <p>🔐 登录后即可使用待办事项功能</p>
          <p>测试账号：user@example.com / 123456</p>
        </div>
      )}
    </>
  )
}

export default App