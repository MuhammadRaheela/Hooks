import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todo/todoSlice"; // Correct Import

export const store = configureStore({
  reducer: {
    todo: todoReducer, // ✅ Use object with key-value
  },
});
