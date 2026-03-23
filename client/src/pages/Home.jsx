import { Container, Typography, Button, Stack, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: "center" }}>
        <Stack spacing={4}>
          
          {/* Title Animation */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h2" fontWeight="bold">
              Digify Task Manager 
            </Typography>
          </motion.div>

          {/* Subtitle Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Your all in one space to organize, track, and crush your daily tasks.
              <br />
              Stay focused. Stay productive.
            </Typography>
          </motion.div>

          {/* Buttons Animation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <Stack direction="row" spacing={3} justifyContent="center">
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "white",
                  color: "#333",
                  fontWeight: "bold",
                  px: 4,
                }}
                onClick={() => navigate("/login")}
              >
                Login
              </Button>

              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: "white",
                  color: "white",
                  fontWeight: "bold",
                  px: 4,
                }}
                onClick={() => navigate("/register")}
              >
                Register
              </Button>
            </Stack>
          </motion.div>

        </Stack>
      </Container>
    </Box>
  );
}