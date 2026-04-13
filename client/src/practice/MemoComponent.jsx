import React from "react";

export default function MemoComponent({
  calculations,
  num1,
  setNum1,
  num2,
  setNum2,
  clicks,
  setClicks,
}) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>🧮 useMemo Calculator</h2>

      <div>
        <input
          value={num1}
          onChange={(e) => setNum1(Number(e.target.value))}
          placeholder="Num 1"
        />
        <input
          value={num2}
          onChange={(e) => setNum2(Number(e.target.value))}
          placeholder="Num 2"
        />
      </div>

      <div style={{ margin: "20px 0" }}>
        <p>Sum: {calculations.sum}</p>
        <p>Product: {calculations.product}</p>
        <p>
          {num1}ⁿᵘᵐ² = {calculations.power}
        </p>
        <p>Average: {calculations.average}</p>
      </div>

      <button onClick={() => setClicks(clicks + 1)}>
        Useless Click #{clicks} (no recalc!)
      </button>

      <p>
        <small>Console logs only when numbers change</small>
      </p>
    </div>
  );
}
