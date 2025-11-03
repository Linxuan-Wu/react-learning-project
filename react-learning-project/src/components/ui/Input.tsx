
// 可复用的输入框组件
interface InputProps {
  type?: 'text' | 'email' | 'password';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
}

function Input({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  error, 
  label 
}: InputProps) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label style={{ 
          display: 'block', 
          marginBottom: '0.5rem',
          fontWeight: 'bold'
        }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '0.75rem',
          border: error ? '2px solid #ff4444' : '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '1rem',
          boxSizing: 'border-box'
        }}
      />
      {error && (
        <p style={{ 
          color: '#ff4444', 
          fontSize: '0.875rem', 
          margin: '0.25rem 0 0 0' 
        }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;