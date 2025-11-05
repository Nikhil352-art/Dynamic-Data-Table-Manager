import { configureStore } from "@reduxjs/toolkit";
import tableReducer from "./slices/tableSlice";
import columnsReducer from "./slices/columnsSlice";

export const store = configureStore({
  reducer: {
    table: tableReducer,
    columns: columnsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
