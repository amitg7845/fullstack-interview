import { useState, useEffect, useMemo, useCallback, memo } from "react";
import { getHello } from "./services/api";
import UserList from "./practice/UserLists";
import CustomUserList from "./practice/customUserList";
import CustomDisplay from "./practice/CustomDisplay";
import Counter from "./practice/Counter";
import CounterReducer from "./practice/CounterReducer";
import { CounterProvider } from "./practice/CounterContext";
import CounterDisplay from "./practice/CounterDisplay";

// Redux
import { Provider } from "react-redux";
import { store } from "./practice/store";
import CounterDisplayRedux from "./practice/CounterDisplayRedux";
import CounterApp from "./practice/CounterApp";
import MemoComponent from "./practice/MemoComponent";
import UseCallBackComp from "./practice/UseCallBackComp";
import LoginForm from "./practice/LoginForm";
import SearchBox from "./practice/SearchBox";

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [num1, setNum1] = useState(2);
  const [num2, setNum2] = useState(4);
  const [clicks, setClicks] = useState(0);
  const [callbackcount, setCallBackCount] = useState(0);

  useEffect(() => {
    getHello()
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // ✅ useMemo: Only recalcs when num1/num2 change
  const calculations = useMemo(() => {
    console.log("🔢 Calculating...");
    return {
      sum: num1 + num2,
      product: num1 * num2,
      power: num1 ** num2,
      average: (num1 + num2) / 2,
    };
  }, [num1, num2]); // Dependencies

  // ✅ useCallback: Same function reference
  const handleClick = useCallback(() => {
    setCallBackCount((c) => c + 1);
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      {/* <h1>Full-stack React + Node</h1> */}
      <h1>React </h1>
      <pre>{JSON.stringify(data?.message ?? "No message", null, 2)}</pre>
      {/*Call restapi in react.js */}
      <UserList />
      {/* Custom COMPONENTS WITH API CALLING */}
      <CustomUserList />
      {/* CUSTOME HOOKS */}
      <CustomDisplay />
      {/* Manage state in React */}
      <Counter />
      <CounterReducer />
      {/* Context API */}
      <CounterProvider>
        <CounterDisplay />
      </CounterProvider>
      {/* Redux (RTK) File 3*/}
      <Provider store={store}>
        <CounterDisplayRedux />
      </Provider>
      {/*Lifting up state  */}
      <CounterApp />
      {/* useMemo */}
      <MemoComponent
        calculations={calculations}
        num1={num1}
        setNum1={setNum1}
        num2={num2}
        setNum2={setNum2}
        clicks={clicks}
        setClicks={setClicks}
      />
      {/* useCallback */}
      <UseCallBackComp
        callbackcount={callbackcount}
        setCallBackCount={setCallBackCount}
        handleClick={handleClick}
      />
      {/* Control component */}
      <LoginForm />
      {/* useRef */}
      <SearchBox />
    </>
  );
}

export default App;
