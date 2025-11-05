import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Row } from "../types";
import { v4 as uuidv4 } from "uuid";

type TableState = {
  rows: Row[];
  sortBy?: { key: string; direction: "asc" | "desc" };
  search: string;
  page: number;
};

const sampleRows: Row[] = [
  { id: uuidv4(), name: "A", email: "a@example.com", age: 24, role: "Developer" },
  { id: uuidv4(), name: "B", email: "b@example.com", age: 34, role: "Manager" },
  { id: uuidv4(), name: "C", email: "c@example.com", age: 22, role: "Designer" },
  // add more sample rows if desired
];

const initialState: TableState = {
  rows: sampleRows,
  sortBy: undefined,
  search: "",
  page: 0,
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setRows(state, action: PayloadAction<Row[]>) {
      state.rows = action.payload;
    },
    addRows(state, action: PayloadAction<Row[]>) {
      state.rows = [...state.rows, ...action.payload];
    },
    updateRow(state, action: PayloadAction<{ id: string; changes: Partial<Row> }>) {
      const idx = state.rows.findIndex((r) => r.id === action.payload.id);
      if (idx >= 0) state.rows[idx] = { ...state.rows[idx], ...action.payload.changes };
    },
    deleteRow(state, action: PayloadAction<string>) {
      state.rows = state.rows.filter((r) => r.id !== action.payload);
    },
    sortBy(state, action: PayloadAction<{ key: string }>) {
      const key = action.payload.key;
      if (!state.sortBy || state.sortBy.key !== key) {
        state.sortBy = { key, direction: "asc" };
      } else {
        state.sortBy.direction = state.sortBy.direction === "asc" ? "desc" : "asc";
      }
      const { direction } = state.sortBy!;
      state.rows = [...state.rows].sort((a: any, b: any) => {
        const av = a[key];
        const bv = b[key];
        if (av == null) return 1;
        if (bv == null) return -1;
        if (av === bv) return 0;
        return direction === "asc" ? (av > bv ? 1 : -1) : av > bv ? -1 : 1;
      });
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 0;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    clearAll(state) {
      state.rows = [];
      state.page = 0;
    },
  },
});

export const {
  setRows,
  addRows,
  updateRow,
  deleteRow,
  sortBy,
  setSearch,
  setPage,
  clearAll,
} = tableSlice.actions;
export default tableSlice.reducer;
