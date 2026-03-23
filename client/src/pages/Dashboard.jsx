import { useEffect, useState } from "react";
import API from "../api/api";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  Chip,
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import LogoutIcon from "@mui/icons-material/Logout";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔹 Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Create task
  const createTask = async () => {
    if (!title) return;

    try {
      await API.post("/tasks", {
        title,
        priority,
        due_date: dueDate,
      });

      setTitle("");
      setPriority("medium");
      setDueDate("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔹 Delete task
  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // 🔹 Toggle task status
  const updateTask = async (task) => {
    await API.put(`/tasks/${task.id}`, {
      ...task,
      status: task.status === "pending" ? "completed" : "pending",
    });
    fetchTasks();
  };

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // 🔹 Stats
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = tasks.filter((t) => t.status === "pending").length;
  const highPriority = tasks.filter((t) => t.priority === "high").length;

  const overdue = tasks.filter(
    (t) =>
      t.due_date &&
      new Date(t.due_date) < new Date() &&
      t.status === "pending"
  ).length;

  // 🔹 Filter + Search
  const filteredTasks = tasks
    .filter((task) =>
      filter === "all" ? true : task.status === filter
    )
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Box sx={{ backgroundColor: "#fff", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="sm">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          
          {/* Header */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h4" fontWeight="bold">
              Dashboard
            </Typography>
            <IconButton onClick={handleLogout}>
              <LogoutIcon />
            </IconButton>
          </Stack>

          {/* Add Task */}
          <Stack spacing={2} mt={4}>
            <TextField
              fullWidth
              label="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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

            <TextField
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <Button variant="contained" size="large" onClick={createTask}>
              Add Task
            </Button>
          </Stack>

          {/* Search + Filter */}
          <Stack spacing={2} mt={4}>
            <TextField
              label="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <TextField
              select
              label="Filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </TextField>
          </Stack>

          {/* Stats */}
          <Stack direction="row" spacing={2} mt={3} flexWrap="wrap">
            <Chip label={`Total: ${total}`} />
            <Chip label={`Completed: ${completed}`} color="success" />
            <Chip label={`Pending: ${pending}`} color="warning" />
            <Chip label={`High Priority: ${highPriority}`} color="error" />
            <Chip label={`Overdue: ${overdue}`} color="secondary" />
          </Stack>

          {/* Task List */}
          <Stack spacing={2} mt={4}>
            {filteredTasks.map((task) => (
              <Card
                key={task.id}
                sx={{
                  borderRadius: 3,
                  transition: "0.3s",
                  border:
                    task.due_date &&
                    new Date(task.due_date) < new Date() &&
                    task.status === "pending"
                      ? "2px solid red"
                      : "none",
                  "&:hover": { transform: "scale(1.02)" },
                }}
              >
                <CardContent>
                  <Stack direction="row" justifyContent="space-between">
                    
                    <div>
                      <Typography variant="h6">{task.title}</Typography>

                      {/* Status */}
                      <Chip
                        label={task.status}
                        onClick={() => updateTask(task)}
                        color={
                          task.status === "completed"
                            ? "success"
                            : "warning"
                        }
                        sx={{ mt: 1, cursor: "pointer" }}
                      />

                      {/* Priority */}
                      <Chip
                        label={task.priority}
                        size="small"
                        sx={{ mt: 1 }}
                        color={
                          task.priority === "high"
                            ? "error"
                            : task.priority === "medium"
                            ? "warning"
                            : "default"
                        }
                      />

                      {/* Due Date */}
                      {task.due_date && (
                        <Typography variant="body2" mt={1}>
                          Due: {task.due_date}
                        </Typography>
                      )}
                    </div>

                    <IconButton onClick={() => deleteTask(task.id)}>
                      <DeleteIcon />
                    </IconButton>

                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

        </motion.div>
      </Container>
    </Box>
  );
}