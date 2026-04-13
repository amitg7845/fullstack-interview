// Child 1: Shows count + increment button
export default function CounterDisplay({ count, onIncrement }) {
  return (
    <div>
      <h3>Display: {count}</h3>
      <button onClick={onIncrement}>+1</button>
    </div>
  );
}
