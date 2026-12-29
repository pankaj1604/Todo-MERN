import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchTasks = async ({ search = "", filter = "all" } = {}) => {
  const params = {};
  if (search.trim()) {
    params.search = search.trim();
  }
  if (filter === "completed") {
    params.completed = "true";
  } else if (filter === "pending") {
    params.completed = "false";
  }

  const response = await api.get("/", { params });
  return response.data;
};

export const createTask = async (taskData) => {
  const response = await api.post("/", taskData);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await api.put(`/${id}`, taskData);
  return response.data;
};

export const updateTaskStatus = async (id, completed) => {
  const response = await api.patch(`/${id}`, { completed });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
