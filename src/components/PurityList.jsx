import React, { useState, useEffect } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  IconButton, TextField, FormControl, InputLabel, Select, MenuItem
} from "@mui/material";
import { Delete, Edit, Save, Cancel } from "@mui/icons-material";
import api from "../api";

const METALS = ["Gold", "Silver", "Platinum"];

export default function PurityList() {
  const [purities, setPurities] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingpurity, setEditingpurity] = useState("");
  const [editingMetal, setEditingMetal] = useState("");
  const [editingDescription, setEditingDescription] = useState("");

  // Fetch purities from API
  const fetchPurities = async () => {
    try {
      const res = await api.get("/purities");
      setPurities(res.data);
    } catch (err) {
      console.error("Error fetching purities", err);
    }
  };

  useEffect(() => {
    fetchPurities();
  }, []);

  const startEdit = (p) => {
    setEditingId(p._id);
    setEditingpurity(p.purity);
    setEditingMetal(p.metal);
    setEditingDescription(p.description || "");
  };

  const cancel = () => {
    setEditingId(null);
    setEditingpurity("");
    setEditingMetal("");
    setEditingDescription("");
  };

  const save = async (id) => {
    try {
      await api.put(`/purities/${id}`, {
        metal: editingMetal,
        purity: editingpurity,
        description: editingDescription,
      });
      cancel();
      fetchPurities(); // Refresh list
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error updating purity");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete purity?")) return;
    try {
      await api.delete(`/purities/${id}`);
      fetchPurities();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Metal</TableCell>
            <TableCell>Purity purity</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {purities.map((p) => (
            <TableRow key={p._id}>
              {/* Metal */}
              <TableCell>
                {editingId === p._id ? (
                  <FormControl fullWidth size="small">
                    <InputLabel>Metal</InputLabel>
                    <Select
                      value={editingMetal}
                      onChange={(e) => setEditingMetal(e.target.value)}
                    >
                      {METALS.map((m) => (
                        <MenuItem key={m} value={m}>
                          {m}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                ) : (
                  p.metal
                )}
              </TableCell>

              {/* Purity purity */}
              <TableCell>
                {editingId === p._id ? (
                  <TextField
                    value={editingpurity}
                    onChange={(e) => setEditingpurity(e.target.value)}
                    size="small"
                    fullWidth
                  />
                ) : (
                  p.purity
                )}
              </TableCell>

              {/* Description */}
              <TableCell>
                {editingId === p._id ? (
                  <TextField
                    value={editingDescription}
                    onChange={(e) => setEditingDescription(e.target.value)}
                    size="small"
                    fullWidth
                  />
                ) : (
                  p.description || "-"
                )}
              </TableCell>

              {/* Created At */}
              <TableCell>{new Date(p.createdAt).toLocaleString()}</TableCell>

              {/* Actions */}
              <TableCell align="center">
                {editingId === p._id ? (
                  <>
                    <IconButton color="primary" onClick={() => save(p._id)}>
                      <Save />
                    </IconButton>
                    <IconButton color="error" onClick={cancel}>
                      <Cancel />
                    </IconButton>
                  </>
                ) : (
                  <>
                    <IconButton color="primary" onClick={() => startEdit(p)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error" onClick={() => remove(p._id)}>
                      <Delete />
                    </IconButton>
                  </>
                )}
              </TableCell>
            </TableRow>
          ))}

          {purities.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No purities found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
