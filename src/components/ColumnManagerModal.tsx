import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  List,
  ListItem,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../hooks";
import { toggleColumn, addColumn } from "../slices/columnsSlice";

type Props = {
  open: boolean;
  onClose: () => void;
};

type FormValues = { key: string; label: string };

const ColumnManagerModal: React.FC<Props> = ({ open, onClose }) => {
  const columns = useAppSelector((s) => s.columns.columns);
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset } = useForm<FormValues>();

  function onToggle(key: string) {
    dispatch(toggleColumn({ key }));
  }

  function onAdd(values: FormValues) {
    const safeKey = values.key.trim().replace(/\s+/g, "_").toLowerCase();
    if (!safeKey) return;
    dispatch(addColumn({ key: safeKey, label: values.label || values.key }));
    reset();
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <List>
          {columns.map((c) => (
            <ListItem key={c.key} secondaryAction={
              <FormControlLabel
                control={<Checkbox checked={c.visible} onChange={() => onToggle(c.key)} />}
                label={c.visible ? "Visible" : "Hidden"}
              />
            }>
              <Box>
                <div style={{ fontWeight: 600 }}>{c.label}</div>
                <div style={{ fontSize: 12, color: "gray" }}>{c.key}</div>
              </Box>
            </ListItem>
          ))}
        </List>

        <Box component="form" onSubmit={handleSubmit(onAdd)} sx={{ mt: 2 }}>
          <TextField {...register("key", { required: true })} label="Field key" fullWidth sx={{ mb: 1 }} />
          <TextField {...register("label")} label="Field label (optional)" fullWidth sx={{ mb: 1 }} />
          <Button type="submit" variant="contained">Add Field</Button>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ColumnManagerModal;
