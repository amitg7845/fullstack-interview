import { useState } from "react";
import CounterIncDisplay from "./CounterIncDisplay";
// Parent: Owns shared state

function CounterApp() {
  const [count, setCount] = useState(0); // Shared state lifted up!

  const handleIncrement = () => setCount(count + 1);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔄 Shared Counter</h2>
      <CounterIncDisplay count={count} onIncrement={handleIncrement} />
      <hr />
      <p>Parent sees: {count}</p>
    </div>
  );
}

export default CounterApp;
