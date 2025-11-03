// 子组件：计数器按钮
interface CounterProps {
  count: number;           // 从父组件接收的数据
  onIncrement: () => void; // 从父组件接收的函数
  label: string;           // 按钮显示的文字
}

function Counter({ count, onIncrement, label }: CounterProps) {
  return (
    <div style={{ margin: '10px', padding: '10px', border: '1px solid #ccc' }}>
      <h3>子组件: {label}</h3>
      <p>当前计数: {count}</p>
      <button onClick={onIncrement}>
        点击增加
      </button>
    </div>
  );
}

export default Counter;