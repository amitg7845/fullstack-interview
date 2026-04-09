import { useState, useEffect } from "react";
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

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    </>
  );
}

export default App;
