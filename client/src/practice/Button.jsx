import { memo } from "react";

// Child button - skips re-render if onClick is same
const Button = memo(({ onClick }) => {
  console.log("Button re-rendered!");
  return <button onClick={onClick}>Click Me</button>;
});

export default Button;
