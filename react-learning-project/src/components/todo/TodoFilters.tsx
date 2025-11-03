import type { TodoFiltersProps, FilterType } from '../../types/todo.types';

function TodoFilters({ currentFilter, onFilterChange, todoCount }: TodoFiltersProps) {
  const filters: Array<{
    key: FilterType;
    label: string;
    count: number;
  }> = [
    { key: 'all', label: '全部', count: todoCount.all },
    { key: 'active', label: '未完成', count: todoCount.active },
    { key: 'completed', label: '已完成', count: todoCount.completed }
  ];

  return (
    <div style={{
      padding: '1rem',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      marginBottom: '1rem'
    }}>
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {filters.map(filter => {
          const isActive = currentFilter === filter.key;
          
          return (
            <button
              key={filter.key}
              onClick={() => onFilterChange(filter.key)}
              style={{
                padding: '0.5rem 1rem',
                border: isActive ? '2px solid #007bff' : '2px solid transparent',
                borderRadius: '20px',
                backgroundColor: isActive ? '#007bff' : 'white',
                color: isActive ? 'white' : '#666',
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: isActive ? '0 2px 8px rgba(0,123,255,0.3)' : '0 1px 3px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = '#f0f0f0';
                  e.currentTarget.style.borderColor = '#ddd';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}
            >
              <span>{filter.label}</span>
              <span style={{
                backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : '#007bff',
                color: isActive ? 'white' : 'white',
                borderRadius: '10px',
                padding: '0.1rem 0.5rem',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                minWidth: '1.5rem',
                textAlign: 'center'
              }}>
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>
      
      {/* 快速统计信息 */}
      {todoCount.all > 0 && (
        <div style={{
          marginTop: '1rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          color: '#666'
        }}>
          {todoCount.completed > 0 && todoCount.active > 0 && (
            <span>
              已完成 {todoCount.completed} 项，还有 {todoCount.active} 项待完成
            </span>
          )}
          {todoCount.completed === todoCount.all && todoCount.all > 0 && (
            <span style={{ color: '#28a745', fontWeight: 'bold' }}>
              🎉 所有任务都已完成！
            </span>
          )}
          {todoCount.active === todoCount.all && todoCount.all > 0 && (
            <span>
              共 {todoCount.all} 项待办事项，加油完成吧！
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default TodoFilters;