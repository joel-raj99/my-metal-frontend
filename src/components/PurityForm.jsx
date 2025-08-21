import React, { useState } from "react";
import {
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
} from "@mui/material";
import api from "../api";
import PurityList from "./PurityList";

const METALS = ["Gold", "Silver", "Platinum"];

export default function PurityForm({ onCreated }) {
  const [metal, setMetal] = useState(METALS[0]);
  const [purity, setPurity] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/purities", { metal, purity, description });
      setPurity("");
      setDescription("");
      setMetal(METALS[0]);
      onCreated && onCreated();
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error creating purity");
    }
  };

  return (
    <Box
      display="flex"
      flexDirection={{ xs: "column", md: "row" }}
      gap={2}
      alignItems="flex-start"
    >
      {/* Form Card */}
      <Paper sx={{ p: 2, flex: 1 }}>
        <Typography variant="h6" mb={2}>
          Create Purity
        </Typography>
        <form onSubmit={submit}>
          <Box
            display="flex"
            flexWrap="wrap"
            gap={2}
            alignItems="center"
          >
            {/* Metal Dropdown */}
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Metal</InputLabel>
              <Select
                value={metal}
                label="Metal"
                onChange={(e) => setMetal(e.target.value)}
              >
                {METALS.map((m) => (
                  <MenuItem key={m} value={m}>
                    {m}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Purity Name */}
            <TextField
              label="Purity Name (e.g., 24K)"
              size="small"
              value={purity}
              onChange={(e) => setPurity(e.target.value)}
              sx={{ minWidth: 150 }}
            />

            {/* Description */}
            <TextField
              label="Description"
              size="small"
              multiline
              rows={1}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              sx={{ minWidth: 250 }}
            />

            {/* Submit Button */}
            <Button type="submit" variant="contained" sx={{ height: 40 }}>
              Create
            </Button>
          </Box>
        </form>
      </Paper>

      {/* List Card */}
      <Paper sx={{ p: 2, flex: 1 }}>
        <Typography variant="h6" mb={2}>
          Purities List
        </Typography>
        <PurityList />
      </Paper>
    </Box>
  );
}
