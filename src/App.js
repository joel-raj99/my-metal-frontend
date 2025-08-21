import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import PurityPage from "./pages/PurityPage";
import RatePage from "./pages/RatePage";
import api, { setAuthToken } from "./api";
import { AppBar, Toolbar, Button, Container, Typography } from "@mui/material";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const navigate = useNavigate();

  useEffect(() => {
    setAuthToken(token);
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  // simple login demo - in real life build login UI. We'll provide a quick login flow
  const quickLogin = async () => {
    try {
      // backend has no initial user; register a quick demo user (if exists, login)
      await api.post("/auth/register", { name: "Demo", email: "demo@demo.com", password: "password123" })
        .then(res => setToken(res.data.token))
        .catch(async () => {
          const res = await api.post("/auth/login", { email: "demo@demo.com", password: "password123" });
          setToken(res.data.token);
        });
    } catch (err) { console.error(err); alert("Login failed"); }
  };

  const logout = () => { setToken(null); setAuthToken(null); navigate("/"); };

  return (
    <>
      <AppBar position="static">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <Button component={Link} to="/" color="inherit">Home</Button>
            <Button component={Link} to="/purities" color="inherit">Purities</Button>
            <Button component={Link} to="/rates" color="inherit">Rates</Button>
          </div>
          <div>
            {!token ? (
              <Button color="inherit" onClick={quickLogin}>Quick Login (demo)</Button>
            ) : (
              <Button color="inherit" onClick={logout}>Logout</Button>
            )}
          </div>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Typography variant="h4">Metal Management — Home</Typography>} />
          <Route path="/purities" element={<PurityPage token={token} />} />
          <Route path="/rates" element={<RatePage token={token} />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
