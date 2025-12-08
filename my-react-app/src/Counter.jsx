import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const updateCount = () => {
    setCount(count + 1);
  };
  const decreaseCount = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };
  return (
    <div className="counter-program">
      <p>{count} </p>
      <div className="button-program">
        <button onClick={updateCount}>Increment Count</button>
        <button onClick={reset}>Reset</button>
        <button onClick={decreaseCount}>Decrement Count</button>
      </div>
    </div>
  );
};

export default Counter;
