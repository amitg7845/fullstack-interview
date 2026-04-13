import Button from "./Button";

function UseCallBackComp({ callbackcount, setCallBackCount, handleClick }) {
  return (
    <div>
      <h2>Count: {callbackcount}</h2>
      <button onClick={() => setCallBackCount((c) => c + 1)}>
        Parent Button
      </button>
      <Button onClick={handleClick} />
    </div>
  );
}

export default UseCallBackComp;
