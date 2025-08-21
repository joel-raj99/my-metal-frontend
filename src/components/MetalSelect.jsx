import React from "react";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

/** metalList is static by requirement */
export const METAL_LIST = ["Gold", "Silver", "Platinum"];

export default function MetalSelect({ value, onChange, label = "Metal", size = "small" }) {
  return (
    <FormControl size={size} fullWidth>
      <InputLabel>{label}</InputLabel>
      <Select label={label} value={value || ""} onChange={e => onChange(e.target.value)}>
        {METAL_LIST.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
      </Select>
    </FormControl>
  );
}
