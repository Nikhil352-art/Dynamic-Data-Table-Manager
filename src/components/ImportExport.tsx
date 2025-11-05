import React, { useRef } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useAppDispatch, useAppSelector } from "../hooks";
import { parseCsvFile, exportToCsv } from "../utils/csv";
import { addRows, setRows } from "../slices/tableSlice";
import { saveAs } from "file-saver";
import type { RootState } from "../store";
import type { ColumnDef } from "../types";
import Input from "@mui/material/Input";

const ImportExport: React.FC = () => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useAppDispatch();
  const rows = useAppSelector((s) => s.table.rows);
  const columns = useAppSelector((s: RootState) => s.columns.columns);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const parsed = await parseCsvFile(f);
      // Add parsed rows to table
      dispatch(addRows(parsed));
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      alert("Failed to parse CSV: " + String(err));
    }
  }

  function handleExport() {
    const visibleCols = columns.filter((c: ColumnDef) => c.visible).map((c) => c.key);
    const { blob, filename } = exportToCsv(rows, visibleCols, "table-export.csv");
    saveAs(blob, filename);
  }

  function handleClear() {
    if (!confirm("Clear all rows?")) return;
    dispatch(setRows([]));
  }

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <label htmlFor="csv-upload">
        <Input
          id="csv-upload"
          type="file"
          inputProps={{ accept: ".csv" }}
          onChange={handleFile}
          sx={{ display: "none" }}
          inputRef={fileRef}
        />
        <Button variant="contained" component="span" onClick={() => fileRef.current?.click()}>
          Import CSV
        </Button>
      </label>

      <Button variant="outlined" onClick={handleExport}>
        Export CSV (visible columns)
      </Button>

      <Button color="error" onClick={handleClear}>
        Clear Table
      </Button>
    </Stack>
  );
};

export default ImportExport;
