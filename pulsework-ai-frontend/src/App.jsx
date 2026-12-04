
import { useCallback, useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from "react-router-dom";

import {
  fetchTasks,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
  getErrorMessage,
  isAdmin,
} from "./lib/api";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import LandingPage from "./components/pages/LandingPage";
import EmployeesPage from "./components/pages/admin/EmployeesPage";
import AdminDashboard from "./components/pages/admin/AdminDashboard";
import SettingsPage from "./components/pages/admin/SettingsPage";
import TasksPage from "./components/pages/admin/TasksPage";
import CreateTask from "./components/pages/admin/CreateTask";
import ProjectsPage from "./components/pages/admin/ProjectsPage";

// Redirect to login when there is no session; adminOnly pages bounce users to the dashboard
function ProtectedRoute({ children, adminOnly = false }) {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && !isAdmin()) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return children;
}

// Refresh tasks from the API whenever the user navigates (e.g. after login)
function TaskSync({ onNavigate }) {
  const { pathname } = useLocation();

  useEffect(() => {
    onNavigate();
  }, [pathname, onNavigate]);

  return null;
}

// Placeholder page for sections that are not built yet
function PlaceholderPage({ title }) {
  return (
    <div className="min-h-screen bg-[#FFF3E3] flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-sm p-10 max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold text-[#4B2E2B]">
          {title}
        </h1>

        <p className="mt-4 text-[#6F4536]">
          This section will be connected to the workspace soon.
        </p>

        <div className="flex justify-center gap-3 mt-8">
          <Link
            to="/admin/dashboard"
            className="rounded-xl bg-[#8C5A3C] text-white px-5 py-3"
          >
            Dashboard
          </Link>

          <Link
            to="/landingpage"
            className="rounded-xl border border-[#C08552] text-[#8C5A3C] px-5 py-3"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  // Tasks are loaded from the MongoDB API once the user is logged in
  const [tasks, setTasks] = useState([]);

  const loadTasks = useCallback(async () => {
    if (!localStorage.getItem("token")) {
      setTasks([]);
      return;
    }
    try {
      setTasks(await fetchTasks());
    } catch (error) {
      console.error("Failed to load tasks:", getErrorMessage(error));
    }
  }, []);

  // Create task
  const handleCreateTask = async (newTask, files = []) => {
    const created = await createTaskApi(newTask, files);
    setTasks((previousTasks) => [created, ...previousTasks]);
  };

  // Edit task
  const handleUpdateTask = async (updatedTask) => {
    try {
      const saved = await updateTaskApi(updatedTask);
      setTasks((previousTasks) =>
        previousTasks.map((task) => (task.id === saved.id ? saved : task))
      );
      return true;
    } catch (error) {
      window.alert(getErrorMessage(error));
      return false;
    }
  };

  // Replace a task after a file change
  const handleReplaceTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTaskApi(taskId);
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== taskId)
      );
    } catch (error) {
      window.alert(getErrorMessage(error));
    }
  };

  return (
    <BrowserRouter>
      <TaskSync onNavigate={loadTasks} />
      <Routes>
        {/* Root route */}
        <Route
          path="/"
          element={<Navigate to="/landingpage" replace />}
        />

        {/* Landing page */}
        <Route
          path="/landingpage"
          element={<LandingPage />}
        />

        {/* Authentication pages */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Admin dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
              />
            </ProtectedRoute>
          }
        />

        {/* Dashboard redirect */}
        <Route
          path="/dashboard"
          element={
            <Navigate
              to="/admin/dashboard"
              replace
            />
          }
        />

        {/* Tasks page */}
        <Route
          path="/admin/tasks"
          element={
            <ProtectedRoute>
              <TasksPage
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
                onReplaceTask={handleReplaceTask}
              />
            </ProtectedRoute>
          }
        />

        {/* Create task page */}
        <Route
          path="/tasks/new"
          element={
            <ProtectedRoute adminOnly>
              <CreateTask
                onCreateTask={handleCreateTask}
              />
            </ProtectedRoute>
          }
        />

        {/* Dashboard sections */}
        <Route
          path="/admin/employees"
          element={<ProtectedRoute adminOnly><EmployeesPage /></ProtectedRoute>}
        />
        <Route
          path="/admin/projects"
          element={<ProtectedRoute adminOnly><ProjectsPage /></ProtectedRoute>}
        />

        <Route
          path="/admin/settings"
          element={<ProtectedRoute><SettingsPage /></ProtectedRoute>}
        />

        {/* Unknown route */}
        <Route
          path="*"
          element={
            <Navigate
              to="/landingpage"
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
