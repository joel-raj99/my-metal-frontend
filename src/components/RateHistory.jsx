import React, { useEffect, useState } from "react";
import { Table, TableHead, TableBody, TableRow, TableCell, TableFooter, TablePagination, Box, TextField, Button } from "@mui/material";
import api from "../api";

export default function RateHistory({ metal, purity }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [qMetal, setQMetal] = useState(metal || "");
  const [qPurity, setQPurity] = useState(purity || "");

  const fetch = async (p = page, rp = rowsPerPage) => {
    const res = await api.get(`/rates?metal=${qMetal}&purity=${qPurity}&page=${p+1}&limit=${rp}`);
    setItems(res.data.items || []);
    setTotal(res.data.total || 0);
  };

  useEffect(() => { fetch(); }, []);

  useEffect(() => {
    setQMetal(metal);
    setQPurity(purity);
  }, [metal, purity]);

  useEffect(() => { fetch(); }, [page, rowsPerPage]);

  const handleSearch = () => { setPage(0); fetch(0, rowsPerPage); };

  return (
    <Box>
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <TextField size="small" label="Metal" value={qMetal} onChange={e => setQMetal(e.target.value)} />
        <TextField size="small" label="Purity ID" value={qPurity} onChange={e => setQPurity(e.target.value)} />
        <Button variant="contained" onClick={handleSearch}>Search</Button>
      </Box>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Purity</TableCell>
            <TableCell>Metal</TableCell>
            <TableCell>Rate</TableCell>
          </TableRow>
        </TableHead>
       <TableBody>
  {items.map(it => (
    <TableRow key={it._id}>
      <TableCell>{new Date(it.date).toLocaleDateString()}</TableCell>
      <TableCell>{it.purity?.purity || "-"}</TableCell> {/* changed from .name */}
      <TableCell>{it.metal}</TableCell>
      <TableCell>{it.rate}</TableCell>
    </TableRow>
  ))}
</TableBody>

      </Table>

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={e => { setRowsPerPage(Number(e.target.value)); setPage(0); }}
      />
    </Box>
  );
}
