import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Log out automatically when the token is rejected
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith("/auth/");
    if (error.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error, fallback = "Something went wrong") =>
  error.response?.data?.message ||
  (error.request ? "Cannot reach the server" : error.message) ||
  fallback;

// ---------- Auth ----------
export const saveSession = ({ token, user }) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

// ---------- Tasks ----------
// Convert a backend task into the shape the existing UI uses
export const normalizeTask = (task) => ({
  id: task._id,
  title: task.title,
  description: task.description,
  employee: task.assignedTo,
  priority: task.priority,
  status: task.status,
  dueDate: task.dueDate ? String(task.dueDate).slice(0, 10) : "",
  attachments: task.attachments || [],
});

// Convert UI task fields into what the backend expects
const toPayload = (task) => ({
  title: task.title,
  description: task.description,
  assignedTo: task.employee,
  priority: task.priority,
  status: task.status,
  dueDate: task.dueDate,
});

export const fetchTasks = async () => {
  const { data } = await api.get("/tasks");
  return data.tasks.map(normalizeTask);
};

export const createTaskApi = async (task, files = []) => {
  const form = new FormData();
  Object.entries(toPayload(task)).forEach(([key, value]) =>
    form.append(key, value ?? "")
  );
  files.forEach((file) => form.append("files", file));

  const { data } = await api.post("/tasks", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalizeTask(data.task);
};

export const updateTaskApi = async (task) => {
  const { data } = await api.put(`/tasks/${task.id}`, toPayload(task));
  return normalizeTask(data.task);
};

export const deleteTaskApi = (id) => api.delete(`/tasks/${id}`);

// ---------- Files ----------
export const uploadFilesApi = async (taskId, files) => {
  const form = new FormData();
  files.forEach((file) => form.append("files", file));
  const { data } = await api.post(`/tasks/${taskId}/files`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalizeTask(data.task);
};

export const deleteFileApi = async (taskId, fileId) => {
  const { data } = await api.delete(`/tasks/${taskId}/files/${fileId}`);
  return normalizeTask(data.task);
};

// Authenticated download (token can't go in a plain <a href>)
export const downloadFileApi = async (taskId, file) => {
  const response = await api.get(`/tasks/${taskId}/files/${file._id}`, {
    responseType: "blob",
  });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.originalName;
  link.click();
  URL.revokeObjectURL(url);
};

export default api;
