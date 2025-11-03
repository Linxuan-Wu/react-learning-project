import { useState, useEffect } from 'react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

interface SimpleTodoProps {
  userId: string;
}

function SimpleTodo({ userId }: SimpleTodoProps) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // 从localStorage加载数据
  useEffect(() => {
    const savedTodos = localStorage.getItem(`todos_${userId}`);
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Failed to load todos:', error);
      }
    }
  }, [userId]);

  // 保存数据到localStorage
  useEffect(() => {
    localStorage.setItem(`todos_${userId}`, JSON.stringify(todos));
  }, [todos, userId]);

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTodos([newTodo, ...todos]);
      setInputValue('');
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  // 过滤待办事项
  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  // 统计信息
  const totalCount = todos.length;
  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = totalCount - completedCount;

  return (
    <div style={{
      maxWidth: '700px',
      margin: '2rem auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        📋 待办事项管理
      </h2>

      {/* 输入区域 */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem'
      }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="添加新的待办事项..."
          maxLength={200}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '1rem'
          }}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              addTodo();
            }
          }}
        />
        <button
          onClick={addTodo}
          disabled={!inputValue.trim()}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
            opacity: inputValue.trim() ? 1 : 0.6,
            fontSize: '1rem'
          }}
        >
          添加
        </button>
      </div>

      {/* 过滤器 */}
      {totalCount > 0 && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem',
          marginBottom: '2rem',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          {[
            { key: 'all', label: '全部', count: totalCount },
            { key: 'active', label: '未完成', count: activeCount },
            { key: 'completed', label: '已完成', count: completedCount }
          ].map(filterOption => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key as 'all' | 'active' | 'completed')}
              style={{
                padding: '0.5rem 1rem',
                border: filter === filterOption.key ? '2px solid #007bff' : '2px solid transparent',
                borderRadius: '20px',
                backgroundColor: filter === filterOption.key ? '#007bff' : 'white',
                color: filter === filterOption.key ? 'white' : '#666',
                cursor: 'pointer',
                fontSize: '0.875rem',
                transition: 'all 0.2s'
              }}
            >
              {filterOption.label} ({filterOption.count})
            </button>
          ))}
        </div>
      )}

      {/* 待办事项列表 */}
      {filteredTodos.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          color: '#999'
        }}>
          {totalCount === 0 ? (
            <>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
              <p>暂无待办事项</p>
              <p>添加第一个任务开始吧！</p>
            </>
          ) : (
            <>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <p>当前筛选条件下没有待办事项</p>
            </>
          )}
        </div>
      ) : (
        <div style={{ marginBottom: '2rem' }}>
          {filteredTodos.map((todo) => (
            <div
              key={todo.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '1rem',
                border: '1px solid #eee',
                borderRadius: '8px',
                marginBottom: '0.5rem',
                backgroundColor: todo.completed ? '#f8f9fa' : 'white',
                transition: 'all 0.2s'
              }}
            >
              {/* 完成状态复选框 */}
              <label style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                marginRight: '1rem'
              }}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  style={{
                    width: '18px',
                    height: '18px',
                    cursor: 'pointer'
                  }}
                />
              </label>

              {/* 待办事项文本 */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: '1rem',
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#999' : '#333',
                  wordBreak: 'break-word',
                  lineHeight: '1.4'
                }}>
                  {todo.text}
                </div>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#999',
                  marginTop: '0.25rem'
                }}>
                  创建于 {new Date(todo.createdAt).toLocaleString('zh-CN')}
                </div>
              </div>

              {/* 删除按钮 */}
              <button
                onClick={() => deleteTodo(todo.id)}
                style={{
                  padding: '0.25rem 0.5rem',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  marginLeft: '1rem'
                }}
              >
                删除
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 统计和操作区域 */}
      {totalCount > 0 && (
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            marginBottom: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#007bff' }}>
                {totalCount}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#666' }}>总计</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#ffc107' }}>
                {activeCount}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#666' }}>待完成</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745' }}>
                {completedCount}
              </div>
              <div style={{ fontSize: '0.875rem', color: '#666' }}>已完成</div>
            </div>
          </div>

          {/* 完成率 */}
          {totalCount > 0 && (
            <div style={{ marginBottom: '1rem' }}>
              <div style={{
                fontSize: '0.875rem',
                color: '#666',
                marginBottom: '0.5rem'
              }}>
                完成进度: {Math.round((completedCount / totalCount) * 100)}%
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#e9ecef',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(completedCount / totalCount) * 100}%`,
                  height: '100%',
                  backgroundColor: completedCount === totalCount ? '#28a745' : '#007bff',
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>
          )}

          {/* 清除已完成按钮 */}
          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              清除已完成 ({completedCount})
            </button>
          )}

          {/* 完成提示 */}
          {completedCount === totalCount && totalCount > 0 && (
            <div style={{
              marginTop: '1rem',
              fontSize: '1rem',
              color: '#28a745',
              fontWeight: 'bold'
            }}>
              🎉 恭喜！所有任务都已完成！
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SimpleTodo;