import { configureStore } from "@reduxjs/toolkit";
import favorilerReducer from "./favorilerSlice";

export const store = configureStore({
  reducer: {
    favoriler: favorilerReducer,
  },
});
