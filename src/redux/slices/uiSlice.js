import { createSlice } from "@reduxjs/toolkit";

let nextId = 0;

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    toasts: [],
  },
  reducers: {
    addToast: (state, action) => {
      const { message, type = "success" } = action.payload;
      state.toasts.push({
        id: ++nextId,
        message,
        type,
      });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addToast, removeToast } = uiSlice.actions;
export default uiSlice.reducer;
