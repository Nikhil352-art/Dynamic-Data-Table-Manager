import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ColumnDef } from "../types";

const LS_KEY = "ddt_columns_v1";

const defaultCols: ColumnDef[] = [
  { key: "name", label: "Name", visible: true },
  { key: "email", label: "Email", visible: true },
  { key: "age", label: "Age", visible: true },
  { key: "role", label: "Role", visible: true },
];

type ColumnsState = {
  columns: ColumnDef[];
};

const initialState: ColumnsState = {
  columns: (() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) return JSON.parse(saved) as ColumnDef[];
    } catch (e) {
      // ignore
    }
    return defaultCols;
  })(),
};

const columnsSlice = createSlice({
  name: "columns",
  initialState,
  reducers: {
    setColumns(state, action: PayloadAction<ColumnDef[]>) {
      state.columns = action.payload;
      localStorage.setItem(LS_KEY, JSON.stringify(action.payload));
    },
    toggleColumn(state, action: PayloadAction<{ key: string }>) {
      state.columns = state.columns.map((c) =>
        c.key === action.payload.key ? { ...c, visible: !c.visible } : c
      );
      localStorage.setItem(LS_KEY, JSON.stringify(state.columns));
    },
    addColumn(state, action: PayloadAction<{ key: string; label: string }>) {
      // avoid duplicate keys
      if (state.columns.find((c) => c.key === action.payload.key)) return;
      state.columns.push({ key: action.payload.key, label: action.payload.label, visible: true });
      localStorage.setItem(LS_KEY, JSON.stringify(state.columns));
    },
    removeColumn(state, action: PayloadAction<string>) {
      state.columns = state.columns.filter((c) => c.key !== action.payload);
      localStorage.setItem(LS_KEY, JSON.stringify(state.columns));
    },
    setVisible(state, action: PayloadAction<{ key: string; visible: boolean }>) {
      state.columns = state.columns.map((c) =>
        c.key === action.payload.key ? { ...c, visible: action.payload.visible } : c
      );
      localStorage.setItem(LS_KEY, JSON.stringify(state.columns));
    },
  },
});

export const { setColumns, toggleColumn, addColumn, removeColumn, setVisible } =
  columnsSlice.actions;
export default columnsSlice.reducer;
