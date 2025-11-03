import { useState } from 'react';
import type { TodoStatsProps } from '../../types/todo.types';

function TodoStats({ todoCount, onClearCompleted }: TodoStatsProps) {
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleClearClick = () => {
    setShowClearConfirm(true);
  };

  const handleClearConfirm = async () => {
    setIsClearing(true);
    try {
      await onClearCompleted();
      setShowClearConfirm(false);
    } catch (error) {
      console.error('Failed to clear completed todos:', error);
    } finally {
      setIsClearing(false);
    }
  };

  const handleClearCancel = () => {
    setShowClearConfirm(false);
  };

  const completionRate = todoCount.all > 0 
    ? Math.round((todoCount.completed / todoCount.all) * 100) 
    : 0;

  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      marginTop: '1rem'
    }}>
      {/* 标题 */}
      <h3 style={{
        margin: '0 0 1rem 0',
        color: '#333',
        fontSize: '1.1rem',
        textAlign: 'center'
      }}>
        📊 任务统计
      </h3>

      {/* 统计信息 */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#007bff',
            marginBottom: '0.25rem'
          }}>
            {todoCount.all}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: '#666'
          }}>
            总计
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#ffc107',
            marginBottom: '0.25rem'
          }}>
            {todoCount.active}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: '#666'
          }}>
            待完成
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: '#28a745',
            marginBottom: '0.25rem'
          }}>
            {todoCount.completed}
          </div>
          <div style={{
            fontSize: '0.875rem',
            color: '#666'
          }}>
            已完成
          </div>
        </div>
      </div>

      {/* 完成率进度条 */}
      {todoCount.all > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              fontSize: '0.875rem',
              color: '#666'
            }}>
              完成进度
            </span>
            <span style={{
              fontSize: '0.875rem',
              fontWeight: 'bold',
              color: completionRate === 100 ? '#28a745' : '#007bff'
            }}>
              {completionRate}%
            </span>
          </div>
          
          <div style={{
            width: '100%',
            height: '8px',
            backgroundColor: '#e9ecef',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${completionRate}%`,
              height: '100%',
              backgroundColor: completionRate === 100 ? '#28a745' : '#007bff',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}

      {/* 清除已完成按钮 */}
      {todoCount.completed > 0 && (
        <div style={{
          borderTop: '1px solid #eee',
          paddingTop: '1rem',
          textAlign: 'center'
        }}>
          {!showClearConfirm ? (
            <button
              onClick={handleClearClick}
              style={{
                padding: '0.5rem 1rem',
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
              清除所有已完成项目 ({todoCount.completed})
            </button>
          ) : (
            <div>
              <div style={{
                marginBottom: '1rem',
                fontSize: '0.875rem',
                color: '#dc3545'
              }}>
                确定要删除所有 {todoCount.completed} 个已完成的待办事项吗？
              </div>
              <div style={{
                display: 'flex',
                gap: '0.5rem',
                justifyContent: 'center'
              }}>
                <button
                  onClick={handleClearConfirm}
                  disabled={isClearing}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    cursor: isClearing ? 'not-allowed' : 'pointer',
                    opacity: isClearing ? 0.6 : 1
                  }}
                >
                  {isClearing ? '删除中...' : '确认删除'}
                </button>
                <button
                  onClick={handleClearCancel}
                  disabled={isClearing}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'transparent',
                    color: '#6c757d',
                    border: '1px solid #6c757d',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    cursor: isClearing ? 'not-allowed' : 'pointer',
                    opacity: isClearing ? 0.6 : 1
                  }}
                >
                  取消
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TodoStats;