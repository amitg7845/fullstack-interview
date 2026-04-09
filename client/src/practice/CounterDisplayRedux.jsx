// CounterDisplay.jsx File 4
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByFive,
  decrementByFive,
  reset,
} from "./counterSlice";

export default function CounterDisplayRedux() {
  const count = useSelector((state) => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Redux Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(incrementByFive())}>+ 5</button>
      <button onClick={() => dispatch(decrementByFive())}>- 5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}
