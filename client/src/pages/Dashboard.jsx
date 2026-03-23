import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Stack,
  MenuItem,
  Chip,
  CircularProgress,
  InputAdornment,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  // =====================
  // FETCH TASKS
  // =====================
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      toast.error("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =====================
  // CREATE TASK
  // =====================
  const createTask = async () => {
    if (!title) return toast.error("Title required");

    try {
      await API.post("/tasks", {
        title,
        priority,
        due_date: dueDate,
      });

      toast.success("Task added");

      setTitle("");
      setPriority("medium");
      setDueDate("");

      fetchTasks();
    } catch (err) {
      toast.error("Failed to create task");
    }
  };

  // =====================
  // DELETE TASK
  // =====================
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Delete failed");
    }
  };

  // =====================
  // UPDATE TASK STATUS
  // =====================
  const updateTask = async (task) => {
    try {
      await API.put(`/tasks/${task.id}`, {
        ...task,
        status: task.status === "pending" ? "completed" : "pending",
      });

      fetchTasks();
    } catch {
      toast.error("Update failed");
    }
  };

  // =====================
  // LOGOUT
  // =====================
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // =====================
  // PRIORITY COLORS
  // =====================
  const getPriorityColor = (priority) => {
    if (priority === "high") return "error";
    if (priority === "medium") return "warning";
    return "success";
  };

  // =====================
  // 🇰🇪 FORMAT DATE
  // =====================
  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <Container maxWidth="sm" sx={{ pt: 5 }}>

        {/* HEADER */}
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#1a1a1a",
            letterSpacing: 1,
          }}
        >
          Digify Tasks Dashboard
        </Typography>

        <Button
          onClick={handleLogout}
          variant="outlined"
          fullWidth
          sx={{ mb: 3 }}
        >
          Logout
        </Button>

        {/* INPUT SECTION */}
        <Stack spacing={2}>
          <TextField
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>

          {/* ✅ DATE WITH CALENDAR ICON */}
          <TextField
            type="date"
            label="Due Date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <CalendarMonthIcon />
                </InputAdornment>
              ),
            }}
          />

          <Button variant="contained" onClick={createTask}>
            Add Task
          </Button>
        </Stack>

        {/* LOADING */}
        {loading && (
          <Stack alignItems="center" mt={3}>
            <CircularProgress />
          </Stack>
        )}

        {/* EMPTY STATE */}
        {!loading && tasks.length === 0 && (
          <Typography align="center" mt={3}>
            No tasks yet. Start by adding one 🚀
          </Typography>
        )}

        {/* TASK LIST */}
        <Stack spacing={2} mt={3}>
          {tasks.map((task) => {
            const isOverdue =
              task.due_date && new Date(task.due_date) < new Date();

            return (
              <Card key={task.id} sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      textDecoration:
                        task.status === "completed"
                          ? "line-through"
                          : "none",
                    }}
                  >
                    {task.title}
                  </Typography>

                  <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
                    <Chip
                      label={task.priority}
                      color={getPriorityColor(task.priority)}
                    />

                    <Chip
                      label={task.status}
                      onClick={() => updateTask(task)}
                      sx={{ cursor: "pointer" }}
                    />

                    {task.due_date && (
                      <Chip
                        label={formatDate(task.due_date)}
                        color={isOverdue ? "error" : "default"}
                      />
                    )}
                  </Stack>

                  <Button
                    color="error"
                    onClick={() => deleteTask(task.id)}
                    sx={{ mt: 1 }}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

      </Container>
    </div>
  );
}