// CounterContext.jsx
import { createContext, useContext, useReducer } from "react";

const CounterContext = createContext();

const initialState = { count: 0 };
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "incrementByFive":
      return { count: state.count + 5 };
    case "decrementByFive":
      return { count: state.count - 5 };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounter() {
  const context = useContext(CounterContext);
  if (!context)
    throw new Error("useCounter must be used within CounterProvider");
  return context;
}
