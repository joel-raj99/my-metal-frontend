import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Grid, TextField, Button, MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import MetalSelect, { METAL_LIST } from "../components/MetalSelect";
import api from "../api";
import RateForm from "../components/RateForm";
import RateHistory from "../components/RateHistory";

export default function RatePage({ token }) {
  const [metal, setMetal] = useState(METAL_LIST[0]);
  const [purities, setPurities] = useState([]);
  const [purityId, setPurityId] = useState("");

  const fetchPurities = async (m = metal) => {
    const res = await api.get(`/purities?metal=${m}`);
    setPurities(res.data);
    if (res.data[0]) setPurityId(res.data[0]._id);
    else setPurityId("");
  };

  useEffect(() => { fetchPurities(metal); }, [metal]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>Metal Rate Management</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <MetalSelect value={metal} onChange={v => setMetal(v)} />
            <FormControl fullWidth size="small" sx={{ mt: 2 }}>
              <InputLabel>Purity</InputLabel>
              <Select label="Purity" value={purityId || ""} onChange={e => setPurityId(e.target.value)}>
                {purities.map(p => <MenuItem key={p._id} value={p._id}>{p.name}</MenuItem>)}
              </Select>
            </FormControl>

            <Box mt={2}>
              <RateForm metal={metal} purity={purityId} onCreated={() => { /* nothing for now */ }} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <RateHistory metal={metal} purity={purityId} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
