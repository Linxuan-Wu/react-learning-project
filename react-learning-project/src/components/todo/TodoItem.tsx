import { useState } from 'react';
import type { TodoItemProps } from '../../types/todo.types';

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      await onDelete(todo.id);
    } catch (error) {
      console.error('Failed to delete todo:', error);
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return '今天';
    } else if (diffDays === 1) {
      return '昨天';
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '1rem',
      borderBottom: '1px solid #eee',
      backgroundColor: 'white',
      transition: 'background-color 0.2s'
    }}>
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
          onChange={handleToggle}
          style={{
            width: '18px',
            height: '18px',
            cursor: 'pointer'
          }}
        />
      </label>

      {/* 待办事项内容 */}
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
          创建于 {formatDate(todo.createdAt)}
        </div>
      </div>

      {/* 删除按钮区域 */}
      <div style={{ marginLeft: '1rem' }}>
        {!showDeleteConfirm ? (
          <button
            onClick={handleDeleteClick}
            disabled={isDeleting}
            style={{
              padding: '0.25rem 0.5rem',
              backgroundColor: 'transparent',
              color: '#dc3545',
              border: '1px solid #dc3545',
              borderRadius: '4px',
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#dc3545';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#dc3545';
            }}
          >
            删除
          </button>
        ) : (
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center'
          }}>
            <span style={{
              fontSize: '0.875rem',
              color: '#dc3545',
              whiteSpace: 'nowrap'
            }}>
              确认删除？
            </span>
            <button
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              style={{
                padding: '0.25rem 0.5rem',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '0.75rem',
                cursor: isDeleting ? 'not-allowed' : 'pointer',
                opacity: isDeleting ? 0.6 : 1
              }}
            >
              {isDeleting ? '删除中...' : '确认'}
            </button>
            <button
              onClick={handleDeleteCancel}
              disabled={isDeleting}
              style={{
                padding: '0.25rem 0.5rem',
                backgroundColor: 'transparent',
                color: '#6c757d',
                border: '1px solid #6c757d',
                borderRadius: '4px',
                fontSize: '0.75rem',
                cursor: isDeleting ? 'not-allowed' : 'pointer',
                opacity: isDeleting ? 0.6 : 1
              }}
            >
              取消
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoItem;