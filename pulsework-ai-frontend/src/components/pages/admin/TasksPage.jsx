
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ListTodo,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  uploadFilesApi,
  deleteFileApi,
  isImageFile,
  isAdmin,
  getErrorMessage,
} from "@/lib/api";

const statusStyles = {
  Pending: "bg-[#F7E5D0] text-[#8C5A3C]",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
};

const priorityStyles = {
  Low: "bg-gray-100 text-gray-600",
  Medium: "bg-orange-100 text-orange-700",
  High: "bg-red-100 text-red-700",
};

const formatDate = (date) => {
  if (!date) return "No due date";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function TasksPage({
  tasks = [],
  onUpdateTask,
  onDeleteTask,
  onReplaceTask,
}) {
  const [fileError, setFileError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [editingTask, setEditingTask] = useState(null);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const filteredTasks = useMemo(() => {
    return safeTasks.filter((task) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        task.title?.toLowerCase().includes(search) ||
        task.employee?.toLowerCase().includes(search) ||
        task.description?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [safeTasks, searchTerm, statusFilter, priorityFilter]);

  const pendingCount = safeTasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressCount = safeTasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = safeTasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const handleEditSubmit = async (event) => {
    event.preventDefault();

    if (!editingTask || !onUpdateTask) return;

    const saved = await onUpdateTask(editingTask);
    if (saved !== false) setEditingTask(null);
  };

  const handleFileUpload = async (event) => {
    const selected = Array.from(event.target.files);
    event.target.value = "";
    if (selected.length === 0) return;

    try {
      setFileError("");
      const updated = await uploadFilesApi(editingTask.id, selected);
      setEditingTask({ ...editingTask, attachments: updated.attachments });
      onReplaceTask?.(updated);
    } catch (error) {
      setFileError(getErrorMessage(error));
    }
  };

  const handleFileDelete = async (file) => {
    try {
      setFileError("");
      const updated = await deleteFileApi(editingTask.id, file._id);
      setEditingTask({ ...editingTask, attachments: updated.attachments });
      onReplaceTask?.(updated);
    } catch (error) {
      setFileError(getErrorMessage(error));
    }
  };



  const handleDelete = () => {
    if (!onDeleteTask || deleteTaskId === null) return;

    onDeleteTask(deleteTaskId);
    setDeleteTaskId(null);
  };

  return (
    <div
      className="min-h-screen bg-[#FFF3E3] text-[#4B2E2B]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Page */}
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-10">
        {/* Back navigation */}
        <Link
          to="/admin/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#8C5A3C] transition hover:text-[#4B2E2B]"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#C08552]">
              WORKSPACE / TASK MANAGEMENT
            </p>

            <h1
              className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              All Tasks
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#6F4536]">
              Keep track of assignments, deadlines and
              everything your team is working on.
            </p>
          </div>

          {isAdmin() && (
            <Button
              asChild
              className="h-11 bg-[#4B2E2B] px-5 text-[#FFF3E3] hover:bg-[#8C5A3C]"
            >
              <Link to="/tasks/new">
                <Plus size={17} className="mr-2" />
                Create Task
              </Link>
            </Button>
          )}
        </div>

        {/* Statistics */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Tasks"
            value={safeTasks.length}
            icon={<ListTodo size={20} />}
            description="All workspace tasks"
          />

          <StatCard
            title="Pending"
            value={pendingCount}
            icon={<Clock3 size={20} />}
            description="Waiting to be started"
          />

          <StatCard
            title="In Progress"
            value={inProgressCount}
            icon={<ArrowUpRight size={20} />}
            description="Currently being worked on"
          />

          <StatCard
            title="Completed"
            value={completedCount}
            icon={<CheckCircle2 size={20} />}
            description="Successfully finished"
          />
        </div>

        {/* Main task section */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#C08552]/25 bg-white shadow-sm">
          {/* Section heading */}
          <div className="flex flex-col justify-between gap-3 border-b border-[#C08552]/20 px-5 py-5 sm:flex-row sm:items-center md:px-7">
            <div>
              <h2 className="text-xl font-bold">Task Overview</h2>
              <p className="mt-1 text-sm text-[#6F4536]">
                Manage and organise your team's work.
              </p>
            </div>

            <span className="w-fit rounded-full bg-[#F7E5D0] px-3 py-1.5 text-xs font-semibold text-[#8C5A3C]">
              {filteredTasks.length} tasks found
            </span>
          </div>

          {/* Search and filters */}
          <div className="flex flex-col gap-3 border-b border-[#C08552]/20 p-5 md:flex-row md:items-center md:px-7">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C5A3C]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search tasks or employees..."
                className="h-11 w-full rounded-xl border border-[#C08552]/25 bg-[#FFFDF9] pl-11 pr-4 text-sm outline-none transition focus:border-[#8C5A3C]"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 rounded-xl border border-[#C08552]/25 bg-[#FFFDF9] px-4 text-sm outline-none focus:border-[#8C5A3C]"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              className="h-11 rounded-xl border border-[#C08552]/25 bg-[#FFFDF9] px-4 text-sm outline-none focus:border-[#8C5A3C]"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Task table */}
          {filteredTasks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#FFF8EF]">
                  <tr className="text-xs font-bold uppercase tracking-wider text-[#8C5A3C]">
                    <th className="px-7 py-4">Task</th>
                    <th className="px-5 py-4">Assigned To</th>
                    <th className="px-5 py-4">Priority</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Due Date</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTasks.map((task) => (
                    <tr
                      key={task.id}
                      className="border-t border-[#C08552]/15 transition hover:bg-[#FFFDF9]"
                    >
                      <td className="px-7 py-5">
                        <div className="max-w-xs">
                          <p className="font-semibold">{task.title}</p>
                          <p className="mt-1 truncate text-xs text-[#8C5A3C]">
                            {task.description || "No description"}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">
                          <div className="flex size-8 items-center justify-center rounded-full bg-[#F7E5D0] text-xs font-bold text-[#8C5A3C]">
                            {task.employee?.charAt(0)?.toUpperCase() || "U"}
                          </div>

                          <span className="text-sm">
                            {task.employee || "Unassigned"}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            priorityStyles[task.priority] ||
                            priorityStyles.Medium
                          }`}
                        >
                          {task.priority || "Medium"}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            statusStyles[task.status] ||
                            statusStyles.Pending
                          }`}
                        >
                          {task.status || "Pending"}
                        </span>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2 whitespace-nowrap text-sm text-[#6F4536]">
                          <CalendarDays size={15} />
                          {formatDate(task.dueDate)}
                        </div>
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingTask({ ...task })}
                            title="Edit task"
                            className="flex size-9 items-center justify-center rounded-lg border border-[#C08552]/25 text-[#8C5A3C] transition hover:bg-[#F7E5D0]"
                          >
                            <Pencil size={15} />
                          </button>

                          {isAdmin() && (
                            <button
                              type="button"
                              onClick={() => setDeleteTaskId(task.id)}
                              title="Delete task"
                              className="flex size-9 items-center justify-center rounded-lg border border-red-200 text-red-500 transition hover:bg-red-50"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-[#F7E5D0] text-[#8C5A3C]">
                <ListTodo size={28} />
              </div>

              <h3 className="mt-5 text-xl font-bold">
                No tasks found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#6F4536]">
                Try changing your search or filters, or create
                a new task for your workspace.
              </p>

              {isAdmin() && (
                <Button
                  asChild
                  className="mt-5 bg-[#4B2E2B] text-[#FFF3E3] hover:bg-[#8C5A3C]"
                >
                  <Link to="/tasks/new">
                    <Plus size={16} className="mr-2" />
                    Create Task
                  </Link>
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Bottom note */}
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-[#8C5A3C] sm:flex-row">
          <p>Keep your tasks organised. Keep your team moving.</p>
          <p>PulseWorks AI · Task Management</p>
        </div>
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B2E2B]/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#FFF3E3] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Edit Task</h2>
                <p className="mt-1 text-sm text-[#6F4536]">
                  Update task information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEditingTask(null)}
                className="flex size-9 items-center justify-center rounded-lg hover:bg-[#F7E5D0]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Task Title
                </label>
                <input
                  required
                  minLength={3}
                  value={editingTask.title || ""}
                  onChange={(event) =>
                    setEditingTask({
                      ...editingTask,
                      title: event.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-[#C08552]/30 bg-white px-4 text-sm outline-none focus:border-[#8C5A3C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingTask.description || ""}
                  onChange={(event) =>
                    setEditingTask({
                      ...editingTask,
                      description: event.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#C08552]/30 bg-white p-4 text-sm outline-none focus:border-[#8C5A3C]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Assigned Employee
                </label>
                <input
                  value={editingTask.employee || ""}
                  onChange={(event) =>
                    setEditingTask({
                      ...editingTask,
                      employee: event.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-[#C08552]/30 bg-white px-4 text-sm outline-none focus:border-[#8C5A3C]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Priority
                  </label>
                  <select
                    value={editingTask.priority || "Medium"}
                    onChange={(event) =>
                      setEditingTask({
                        ...editingTask,
                        priority: event.target.value,
                      })
                    }
                    className="h-11 w-full rounded-xl border border-[#C08552]/30 bg-white px-3 text-sm outline-none focus:border-[#8C5A3C]"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Status
                  </label>
                  <select
                    value={editingTask.status || "Pending"}
                    onChange={(event) =>
                      setEditingTask({
                        ...editingTask,
                        status: event.target.value,
                      })
                    }
                    className="h-11 w-full rounded-xl border border-[#C08552]/30 bg-white px-3 text-sm outline-none focus:border-[#8C5A3C]"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Due Date
                </label>
                <input
                  type="date"
                  value={editingTask.dueDate || ""}
                  onChange={(event) =>
                    setEditingTask({
                      ...editingTask,
                      dueDate: event.target.value,
                    })
                  }
                  className="h-11 w-full rounded-xl border border-[#C08552]/30 bg-white px-4 text-sm outline-none focus:border-[#8C5A3C]"
                />
              </div>

              {/* Attachments */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Attachments
                </label>

                {(editingTask.attachments || []).length === 0 ? (
                  <p className="mb-2 text-xs text-[#8C5A3C]">
                    No files attached.
                  </p>
                ) : (
                  <ul className="mb-2 space-y-1">
                    {editingTask.attachments.map((file) => (
                      <li
                        key={file._id}
                        className="flex items-center justify-between rounded-lg bg-[#F7E5D0] px-3 py-2 text-xs"
                      >
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex min-w-0 items-center gap-2 font-medium text-[#4B2E2B] hover:underline"
                        >
                          {isImageFile(file) && (
                            <img
                              src={file.url}
                              alt={file.originalName}
                              className="h-10 w-10 shrink-0 rounded-md object-cover"
                            />
                          )}
                          <span className="truncate">{file.originalName}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleFileDelete(file)}
                          className="ml-3 text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="w-full text-xs"
                />

                {fileError && (
                  <p className="mt-1 text-xs text-red-600">{fileError}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingTask(null)}
                  className="border-[#C08552]/30 text-[#4B2E2B]"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="bg-[#4B2E2B] text-[#FFF3E3] hover:bg-[#8C5A3C]"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTaskId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B2E2B]/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#FFF3E3] p-6 shadow-2xl">
            <div className="flex size-12 items-center justify-center rounded-xl bg-red-100 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2 className="mt-4 text-xl font-bold">
              Delete this task?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#6F4536]">
              This task will be removed from your workspace.
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDeleteTaskId(null)}
                className="border-[#C08552]/30 text-[#4B2E2B]"
              >
                Cancel
              </Button>

              <Button
                type="button"
                onClick={handleDelete}
                className="bg-red-600 text-white hover:bg-red-700"
              >
                Delete Task
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, description }) {
  return (
    <div className="rounded-2xl border border-[#C08552]/25 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#6F4536]">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
        </div>

        <div className="flex size-11 items-center justify-center rounded-xl bg-[#F7E5D0] text-[#8C5A3C]">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-[#8C5A3C]">{description}</p>
    </div>
  );
}

export default TasksPage;
