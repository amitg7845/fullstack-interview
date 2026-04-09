// counterSlice.js (RTK) File 1
// Redux (Large Apps, Predictable)
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: { count: 0 },
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    incrementByFive: (state) => {
      state.count += 5;
    },
    decrementByFive: (state) => {
      state.count -= 5;
    },
    reset: (state) => {
      state.count = 0;
    },
  },
});

export const { increment, decrement, incrementByFive, decrementByFive, reset } =
  counterSlice.actions;
export default counterSlice.reducer;
