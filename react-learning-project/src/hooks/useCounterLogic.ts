// 自定义Hook - 逻辑复用模块
import { useState } from 'react';

export function useCounterLogic() {
  const [totalClicks, setTotalClicks] = useState(0);
  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);

  const handleCounter1Increment = () => {
    setCounter1(prev => prev + 1);
    setTotalClicks(prev => prev + 1);
  };

  const handleCounter2Increment = () => {
    setCounter2(prev => prev + 2);
    setTotalClicks(prev => prev + 1);
  };

  // 扩展：重置功能
  const resetCounters = () => {
    setCounter1(0);
    setCounter2(0);
    setTotalClicks(0);
  };

  // 扩展：获取统计信息
  const getStats = () => ({
    totalClicks,
    counter1,
    counter2,
    average: totalClicks > 0 ? (counter1 + counter2) / totalClicks : 0
  });

  return {
    counter1,
    counter2,
    totalClicks,
    handleCounter1Increment,
    handleCounter2Increment,
    resetCounters,
    getStats
  };
}