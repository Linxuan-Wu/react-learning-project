import React, { useState } from 'react';
import type { TodoInputProps } from '../../types/todo.types';

function TodoInput({ onAddTodo, disabled = false }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || disabled || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onAddTodo(inputValue.trim());
      setInputValue(''); // 清空输入框
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as React.FormEvent);
    }
  };

  return (
    <div style={{
      padding: '1rem',
      borderBottom: '1px solid #eee',
      backgroundColor: '#fafafa'
    }}>
      <form onSubmit={handleSubmit}>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center'
        }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="添加新的待办事项..."
            disabled={disabled || isSubmitting}
            maxLength={200}
            style={{
              flex: 1,
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.2s',
              backgroundColor: disabled ? '#f5f5f5' : 'white'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007bff';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#ddd';
            }}
          />
          
          <button
            type="submit"
            disabled={!inputValue.trim() || disabled || isSubmitting}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              fontSize: '1rem',
              cursor: (!inputValue.trim() || disabled || isSubmitting) ? 'not-allowed' : 'pointer',
              opacity: (!inputValue.trim() || disabled || isSubmitting) ? 0.6 : 1,
              transition: 'all 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            {isSubmitting ? '添加中...' : '添加'}
          </button>
        </div>
        
        {inputValue.length > 0 && (
          <div style={{
            marginTop: '0.5rem',
            fontSize: '0.875rem',
            color: inputValue.length > 180 ? '#dc3545' : '#666'
          }}>
            {inputValue.length}/200 字符
          </div>
        )}
      </form>
    </div>
  );
}

export default TodoInput;