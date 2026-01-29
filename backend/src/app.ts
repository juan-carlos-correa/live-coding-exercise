import express from "express";
import cors from "cors";

// In-memory representation of tasks. Each task has a simple id,
// a title and a completed flag.  Tasks are not persisted across restarts.
export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary task store
export let tasks: Task[] = [
  { id: 1, title: "Buy milk", completed: false },
  { id: 2, title: "Call the doctor", completed: false },
];

// Helper to reset tasks (useful for testing)
export const resetTasks = (newTasks: Task[] = []) => {
  tasks = newTasks;
};

// Endpoint to get all tasks
app.get("/api/tasks", (_req, res) => {
  res.json(tasks);
});

// Endpoint to create a new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;
  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ message: "Title is required" });
  }
  const newTask: Task = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title: title.trim(),
    completed: false,
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});
