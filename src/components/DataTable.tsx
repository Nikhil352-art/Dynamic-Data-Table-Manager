import React, { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  TextField,
  TablePagination,
  Toolbar,
  Typography,
  Stack,
  Button,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SortIcon from "@mui/icons-material/Sort";
import ManageColumnsIcon from "@mui/icons-material/ViewColumn";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import { useAppDispatch, useAppSelector } from "../hooks";
import { deleteRow, sortBy, setSearch, setPage, updateRow } from "../slices/tableSlice";
import ColumnManagerModal from "./ColumnManagerModal";
import type { ColumnDef, Row } from "../types";

const ROWS_PER_PAGE = 10;

const DataTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const rows = useAppSelector((s) => s.table.rows);
  const search = useAppSelector((s) => s.table.search);
  const page = useAppSelector((s) => s.table.page);
  const columns = useAppSelector((s) => s.columns.columns);

  const [manageOpen, setManageOpen] = useState(false);
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, any>>({});

  const visibleCols = columns.filter((c) => c.visible);

  const filtered = useMemo(() => {
    if (!search) return rows;
    const q = search.toLowerCase();
    return rows.filter((r) =>
      Object.entries(r).some(([k, v]) =>
        String(v ?? "").toLowerCase().includes(q)
      )
    );
  }, [rows, search]);

  const paginated = useMemo(() => {
    const start = page * ROWS_PER_PAGE;
    return filtered.slice(start, start + ROWS_PER_PAGE);
  }, [filtered, page]);

  function onSort(key: string) {
    dispatch(sortBy({ key }));
  }

  function onSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    dispatch(setSearch(e.target.value));
  }

  function onChangePage(_: any, newPage: number) {
    dispatch(setPage(newPage));
  }

  function startEdit(row: Row) {
    setEditingRowId(row.id);
    setEditValues({ ...row });
  }

  function cancelEdit() {
    setEditingRowId(null);
    setEditValues({});
  }

  function saveEdit() {
    if (!editingRowId) return;
    // validate age
    const age = editValues.age;
    if (age !== null && age !== "" && Number.isNaN(Number(age))) {
      alert("Age must be a number");
      return;
    }
    dispatch(updateRow({ id: editingRowId, changes: editValues }));
    setEditingRowId(null);
  }

  function removeRow(id: string) {
    if (!confirm("Delete this row?")) return;
    dispatch(deleteRow(id));
  }

  function handleFieldChange(field: string, value: any) {
    setEditValues((s) => ({ ...s, [field]: value }));
  }

  return (
    <>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="h6">Table</Typography>
          <TextField size="small" placeholder="Global search..." onChange={onSearchChange} />
        </Stack>

        <Stack direction="row" spacing={1}>
          <Button startIcon={<ManageColumnsIcon />} onClick={() => setManageOpen(true)}>
            Manage Columns
          </Button>
        </Stack>
      </Toolbar>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {visibleCols.map((col: ColumnDef) => (
                <TableCell key={col.key} sx={{ fontWeight: 700 }}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <span>{col.label}</span>
                    <IconButton size="small" onClick={() => onSort(col.key)}><SortIcon fontSize="small" /></IconButton>
                  </Stack>
                </TableCell>
              ))}
              <TableCell sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginated.map((row) => (
              <TableRow key={row.id}>
                {visibleCols.map((col) => (
                  <TableCell key={col.key}>
                    {editingRowId === row.id ? (
                      <TextField
                        size="small"
                        value={editValues[col.key] ?? ""}
                        onChange={(e) => handleFieldChange(col.key, e.target.value)}
                      />
                    ) : (
                      String(row[col.key] ?? "")
                    )}
                  </TableCell>
                ))}

                <TableCell>
                  {editingRowId === row.id ? (
                    <>
                      <IconButton aria-label="save" onClick={saveEdit}><SaveIcon /></IconButton>
                      <IconButton aria-label="cancel" onClick={cancelEdit}><CancelIcon /></IconButton>
                    </>
                  ) : (
                    <>
                      <IconButton onClick={() => startEdit(row)}><EditIcon /></IconButton>
                      <IconButton onClick={() => removeRow(row.id)}><DeleteIcon /></IconButton>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}

            {paginated.length === 0 && (
              <TableRow>
                <TableCell colSpan={visibleCols.length + 1} align="center">
                  No rows
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={filtered.length}
        page={page}
        onPageChange={onChangePage}
        rowsPerPage={ROWS_PER_PAGE}
        rowsPerPageOptions={[ROWS_PER_PAGE]}
      />

      <ColumnManagerModal open={manageOpen} onClose={() => setManageOpen(false)} />
    </>
  );
};

export default DataTable;
