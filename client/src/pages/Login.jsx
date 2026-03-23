import { useState } from "react";
import API from "../api/api";
import { useNavigate, Link } from "react-router-dom";
import {
  Container,
  TextField,
  Button,
  Typography,
  Stack,
  Paper,
} from "@mui/material";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
        <Paper elevation={5} sx={{ p: 4, borderRadius: 4 }}>
          <Stack spacing={3}>
            <Typography variant="h4" textAlign="center" fontWeight="bold">
              Login
            </Typography>

            <TextField label="Email" fullWidth onChange={(e) => setEmail(e.target.value)} />
            <TextField type="password" label="Password" fullWidth onChange={(e) => setPassword(e.target.value)} />

            <Button variant="contained" fullWidth onClick={handleLogin}>
              Login
            </Button>

            <Typography textAlign="center">
              Don’t have an account? <Link to="/register">Register</Link>
            </Typography>

            <Typography textAlign="center">
              <Link to="/">← Back Home</Link>
            </Typography>
          </Stack>
        </Paper>
      </motion.div>
    </Container>
  );
}