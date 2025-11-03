import type { TodoListProps } from '../../types/todo.types';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, isLoading = false }: TodoListProps) {
  
  if (isLoading) {
    return (
      <div style={{
        padding: '2rem',
        textAlign: 'center',
        color: '#666'
      }}>
        <div style={{
          fontSize: '1rem',
          marginBottom: '0.5rem'
        }}>
          正在加载待办事项...
        </div>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #007bff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto'
        }} />
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div style={{
        padding: '3rem 2rem',
        textAlign: 'center',
        color: '#999'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>
          📝
        </div>
        <h3 style={{
          margin: '0 0 0.5rem 0',
          color: '#666'
        }}>
          暂无待办事项
        </h3>
        <p style={{
          margin: 0,
          fontSize: '0.9rem'
        }}>
          添加第一个待办事项开始管理您的任务吧！
        </p>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      {todos.map((todo, index) => (
        <div key={todo.id}>
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
          {/* 最后一项不显示分割线 */}
          {index < todos.length - 1 && (
            <div style={{
              height: '1px',
              backgroundColor: '#eee',
              margin: '0 1rem'
            }} />
          )}
        </div>
      ))}
    </div>
  );
}

export default TodoList;