import React, { useEffect, useState } from "react";
import { Box, Grid, Paper, Typography } from "@mui/material";
import api from "../api";
import PurityForm from "../components/PurityForm";

export default function PurityPage() {
  const [metal, setMetal] = useState("Gold");

  const fetchPurities = async () => {
    await api.get(`/purities?metal=${metal}`);
  };

  useEffect(() => {
    fetchPurities();
  }, [metal]);

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Purity Management
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <PurityForm metal={metal} onCreated={fetchPurities} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
