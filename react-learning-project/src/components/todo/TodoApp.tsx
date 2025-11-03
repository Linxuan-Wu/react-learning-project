import { useTodos } from '../../hooks/useTodos';
import TodoInput from './TodoInput';
import TodoFilters from './TodoFilters';
import TodoList from './TodoList';
import TodoStats from './TodoStats';

interface TodoAppProps {
  userId: string;
}

function TodoApp({ userId }: TodoAppProps) {
  const {
    todos,
    filter,
    isLoading,
    error,
    todoCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    setFilter,
    clearError
  } = useTodos({ userId });

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '1rem'
    }}>
      {/* 标题区域 */}
      <div style={{
        textAlign: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{
          margin: '0 0 0.5rem 0',
          color: '#333',
          fontSize: '2rem'
        }}>
          📋 待办事项管理
        </h1>
        <p style={{
          margin: 0,
          color: '#666',
          fontSize: '1rem'
        }}>
          高效管理您的日常任务
        </p>
      </div>

      {/* 错误提示 */}
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>{error}</span>
          <button
            onClick={clearError}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#721c24',
              cursor: 'pointer',
              fontSize: '1.2rem',
              padding: '0 0.5rem'
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* 输入区域 */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: '1rem',
        overflow: 'hidden'
      }}>
        <TodoInput onAddTodo={addTodo} disabled={isLoading} />
      </div>

      {/* 过滤器 */}
      {todoCount.all > 0 && (
        <TodoFilters
          currentFilter={filter}
          onFilterChange={setFilter}
          todoCount={todoCount}
        />
      )}

      {/* 待办事项列表 */}
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        isLoading={isLoading}
      />

      {/* 统计信息 */}
      {todoCount.all > 0 && (
        <TodoStats
          todoCount={todoCount}
          onClearCompleted={clearCompleted}
        />
      )}

      {/* 空状态提示（当没有待办事项时） */}
      {!isLoading && todoCount.all === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem 1rem',
          color: '#999'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '1rem'
          }}>
            ✨
          </div>
          <h3 style={{
            margin: '0 0 1rem 0',
            color: '#666'
          }}>
            开始您的高效之旅
          </h3>
          <p style={{
            margin: 0,
            fontSize: '1rem',
            lineHeight: '1.6'
          }}>
            在上方输入框中添加您的第一个待办事项，<br />
            让我们一起把想法变成行动！
          </p>
        </div>
      )}
    </div>
  );
}

export default TodoApp;