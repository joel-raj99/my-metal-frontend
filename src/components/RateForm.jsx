import React, { useState, useEffect } from "react";
import { TextField, Button, Box, Typography, MenuItem } from "@mui/material";
import api from "../api";
import dayjs from "dayjs";

export default function RateForm({ metal: initialMetal, purity: initialPurity, onCreated }) {
  const [metal, setMetal] = useState(initialMetal || "");
  const [purity, setPurity] = useState(initialPurity || "");
  const [purities, setPurities] = useState([]);

  const [rate, setRate] = useState("");
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));
  const [latestNote, setLatestNote] = useState(null);

  // Fetch purities when metal changes
  useEffect(() => {
    const fetchPurities = async () => {
      if (!metal) {
        setPurities([]);
        setPurity("");
        return;
      }
      try {
        const res = await api.get(`/purities?metal=${metal}`);
        setPurities(res.data || []);
        if (res.data.length && !purity) {
          setPurity(res.data[0]._id); // default to first purity
        }
      } catch (err) {
        console.error("Failed to fetch purities:", err);
        setPurities([]);
      }
    };
    fetchPurities();
  }, [metal]);

  // Fetch latest rate
  useEffect(() => {
    const fetchLatest = async () => {
      if (!metal || !purity) return setLatestNote(null);
      try {
        const res = await api.get(`/rates?metal=${metal}&purity=${purity}&latestOnly=true`);
        setLatestNote(res.data.latest || null);
      } catch {
        setLatestNote(null);
      }
    };
    fetchLatest();
  }, [metal, purity]);

  const submit = async (e) => {
    e?.preventDefault();
    if (!metal || !purity || rate === "") {
      return alert("Select metal, purity and fill rate");
    }
    try {
      await api.post("/rates", { metal, purity, rate: Number(rate), date });
      setRate("");
      onCreated && onCreated();
      alert("Rate saved");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Error");
    }
  };

  return (
    <Box component="form" onSubmit={submit}>
      <Box mb={1}>
        <TextField
          select
          label="Metal"
          value={metal}
          onChange={(e) => setMetal(e.target.value)}
          fullWidth
          size="small"
        >
          <MenuItem value="Gold">Gold</MenuItem>
          <MenuItem value="Silver">Silver</MenuItem>
        </TextField>
      </Box>

      <Box mb={1}>
        <TextField
          select
          label="Purity"
          value={purity}
          onChange={(e) => setPurity(e.target.value)}
          fullWidth
          size="small"
          disabled={!metal}
        >
          {purities.map((p) => (
            <MenuItem key={p._id} value={p._id}>
              {p.purity} {/* backend field */}
            </MenuItem>
          ))}
        </TextField>
      </Box>

      {latestNote ? (
        <Typography variant="caption">
          Latest: {latestNote.rate} on {new Date(latestNote.date).toLocaleDateString()}
        </Typography>
      ) : (
        <Typography variant="caption">No previous rate found.</Typography>
      )}

      <Box mt={1}>
        <TextField
          label="Rate"
          fullWidth
          size="small"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </Box>

      <Box mt={1}>
        <TextField
          label="Date"
          type="date"
          fullWidth
          size="small"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
      </Box>

      <Box mt={1}>
        <Button type="submit" variant="contained" fullWidth>
          Save Rate
        </Button>
      </Box>
    </Box>
  );
}
