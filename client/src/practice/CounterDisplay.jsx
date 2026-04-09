// CounterDisplay.jsx (uses context anywhere)
import { useCounter } from "./CounterContext";

export default function CounterDisplay() {
  const { state, dispatch } = useCounter();

  return (
    <div>
      <h2>Global Count: {state.count}</h2>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "incrementByFive" })}>+ 5</button>
      <button onClick={() => dispatch({ type: "decrementByFive" })}>- 5</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
