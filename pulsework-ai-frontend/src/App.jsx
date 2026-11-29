
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import LandingPage from "./components/pages/LandingPage";

import AdminDashboard, {
  sampleTasks,
} from "./components/pages/admin/AdminDashboard";

import TasksPage from "./components/pages/admin/TasksPage";
import CreateTask from "./components/pages/admin/CreateTask";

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
  // Temporary frontend task state.
  // Later, this will be replaced by MongoDB API calls.
  const [tasks, setTasks] = useState(sampleTasks);

  // Create task
  const handleCreateTask = (newTask) => {
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };

    setTasks((previousTasks) => [
      taskWithId,
      ...previousTasks,
    ]);
  };

  // Edit task
  const handleUpdateTask = (updatedTask) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === updatedTask.id
          ? { ...task, ...updatedTask }
          : task
      )
    );
  };

  // Delete task
  const handleDeleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter(
        (task) => task.id !== taskId
      )
    );
  };

  return (
    <BrowserRouter>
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
            <AdminDashboard
              tasks={tasks}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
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
            <TasksPage
              tasks={tasks}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
            />
          }
        />

        {/* Create task page */}
        <Route
          path="/tasks/new"
          element={
            <CreateTask
              onCreateTask={handleCreateTask}
            />
          }
        />

        {/* Dashboard sections */}
        <Route
          path="/admin/employees"
          element={
            <PlaceholderPage title="Employees" />
          }
        />

        <Route
          path="/admin/projects"
          element={
            <PlaceholderPage title="Projects" />
          }
        />

        <Route
          path="/admin/settings"
          element={
            <PlaceholderPage title="Settings" />
          }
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
