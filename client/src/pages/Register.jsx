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

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully");
      navigate("/login");
    } catch {
      alert("Error registering");
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}>
        <Paper elevation={5} sx={{ p: 4, borderRadius: 4 }}>
          <Stack spacing={2}>
            <Typography variant="h4" textAlign="center" fontWeight="bold">
              Register
            </Typography>

            <TextField label="First Name" onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            <TextField label="Last Name" onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
            <TextField label="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <TextField type="password" label="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

            <Button variant="contained" fullWidth onClick={handleRegister}>
              Register
            </Button>

            <Typography textAlign="center">
              Already have an account? <Link to="/login">Login</Link>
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