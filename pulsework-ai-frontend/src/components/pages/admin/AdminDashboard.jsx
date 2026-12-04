
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  FolderKanban,
  Settings,
  Plus,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  AlertCircle,
  CalendarDays,
  TrendingUp,
  Activity,
  Circle,
  ListTodo,
  ChevronRight,
  Bell,
  Search,
  Sparkles,
} from "lucide-react";
import { isAdmin } from "@/lib/api";

// Temporary frontend task data
// This will later be replaced by backend data.
export const sampleTasks = [
  {
    id: 1,
    title: "Design Login Page",
    description: "Create the login interface for PulseWorks AI",
    employee: "Neethu",
    priority: "High",
    status: "Completed",
    dueDate: "2026-12-03",
  },
  {
    id: 2,
    title: "Develop Dashboard",
    description: "Build the admin workspace dashboard",
    employee: "Arun",
    priority: "High",
    status: "In Progress",
    dueDate: "2026-12-05",
  },
  {
    id: 3,
    title: "Database Integration",
    description: "Prepare the database integration module",
    employee: "Kavya",
    priority: "Medium",
    status: "Pending",
    dueDate: "2026-12-08",
  },
  {
    id: 4,
    title: "Testing and Validation",
    description: "Test workspace features and validate results",
    employee: "Rahul",
    priority: "Low",
    status: "Pending",
    dueDate: "2026-12-10",
  },
];

const navigation = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Tasks",
    path: "/admin/tasks",
    icon: ClipboardList,
  },
  {
    name: "Employees",
    path: "/admin/employees",
    icon: Users,
  },
  {
    name: "Projects",
    path: "/admin/projects",
    icon: FolderKanban,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

// Pages only admins can open
const adminOnlyPaths = ["/admin/employees", "/admin/projects"];

function getStatus(task) {
  return task.status || "Pending";
}

function getEmployee(task) {
  return task.employee || task.assignedTo || "Unassigned";
}

function formatDate(date) {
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
}

function getInitials(name) {
  if (!name || name === "Unassigned") return "?";

  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-[#E3E9D8] text-[#53633D]",
    "In Progress": "bg-[#F5E1C8] text-[#9A642F]",
    Pending: "bg-[#F0E5DA] text-[#8C5A3C]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || styles.Pending
      }`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "text-[#A64B3C]",
    Medium: "text-[#B17A35]",
    Low: "text-[#718052]",
  };

  return (
    <span
      className={`text-sm font-medium ${
        styles[priority] || "text-[#8C5A3C]"
      }`}
    >
      {priority || "Medium"}
    </span>
  );
}

function AdminDashboard({ tasks = [] }) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const totalTasks = safeTasks.length;

  const completedTasks = safeTasks.filter(
    (task) => getStatus(task) === "Completed"
  ).length;

  const inProgressTasks = safeTasks.filter(
    (task) => getStatus(task) === "In Progress"
  ).length;

  const pendingTasks = safeTasks.filter(
    (task) => getStatus(task) === "Pending"
  ).length;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const highPriorityTasks = safeTasks.filter(
    (task) => task.priority === "High"
  ).length;

  const recentTasks = [...safeTasks].slice(0, 5);

  const upcomingTasks = [...safeTasks]
    .filter((task) => getStatus(task) !== "Completed")
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return new Date(a.dueDate) - new Date(b.dueDate);
    })
    .slice(0, 4);

  const statusBreakdown = [
    {
      label: "Completed",
      count: completedTasks,
      color: "bg-[#718052]",
    },
    {
      label: "In Progress",
      count: inProgressTasks,
      color: "bg-[#C08552]",
    },
    {
      label: "Pending",
      count: pendingTasks,
      color: "bg-[#D9BFA5]",
    },
  ];

  const priorityBreakdown = [
    {
      label: "High",
      count: safeTasks.filter(
        (task) => task.priority === "High"
      ).length,
      color: "bg-[#A64B3C]",
    },
    {
      label: "Medium",
      count: safeTasks.filter(
        (task) => task.priority === "Medium"
      ).length,
      color: "bg-[#C08552]",
    },
    {
      label: "Low",
      count: safeTasks.filter(
        (task) => task.priority === "Low"
      ).length,
      color: "bg-[#718052]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF3E3] text-[#4B2E2B] md:flex">

      {/* Sidebar */}
      <aside className="w-full border-b border-[#E9D5BE] bg-[#F7E5D0] md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-b-0 md:border-r">
        <div className="px-7 py-8">
          <Link to="/admin/dashboard">
            <h1 className="font-serif text-3xl font-bold tracking-tight">
              PulseWorks.
            </h1>

            <p className="mt-2 text-xs tracking-[0.25em] text-[#8C5A3C]">
              AI WORKSPACE
            </p>
          </Link>
        </div>

        <nav className="flex gap-2 overflow-x-auto px-4 pb-4 md:flex-col md:overflow-visible">
          {navigation
            .filter((item) => isAdmin() || !adminOnlyPaths.includes(item.path))
            .map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#4B2E2B] text-[#FFF3E3]"
                      : "text-[#6F4536] hover:bg-[#EBD4BC]"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden flex-1 md:block" />

        <div className="hidden p-5 md:block">
          <div className="rounded-2xl border border-[#E5CBB0] bg-[#FFF3E3] p-4">
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-[#C08552]" />
              <p className="text-sm font-semibold">
                PulseWorks AI
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#8C5A3C]">
              Your team's work, organized in one place.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-w-0 flex-1 px-5 py-7 md:ml-64 md:px-10 md:py-10">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C08552]">
              Workspace overview
            </p>

            <h1 className="font-serif text-3xl md:text-4xl">
              {isAdmin() ? "Admin Dashboard" : "My Dashboard"}
            </h1>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Here's what's happening across your workspace.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8D2BB] bg-[#F7E5D0] transition hover:bg-[#EBD4BC]"
              aria-label="Notifications"
            >
              <Bell size={19} />
            </button>

            {isAdmin() && (
              <Link
                to="/tasks/new"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4B2E2B] px-5 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
              >
                <Plus size={17} />
                Create Task
              </Link>
            )}
          </div>
        </header>

        {/* Welcome banner */}
        <section className="relative mb-8 overflow-hidden rounded-3xl border border-[#E9D3BB] bg-[#F7E5D0] p-7 md:p-9">
          <div className="relative z-10 max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A56D42]">
              Your workspace at a glance
            </p>

            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Let's get things
              <br />
              <span className="italic text-[#C08552]">
                moving.
              </span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#6F4536]">
              Track your team's progress, stay ahead of deadlines,
              and keep every project moving forward.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to="/admin/tasks"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8C5A3C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#4B2E2B]"
              >
                View all tasks
                <ArrowUpRight size={16} />
              </Link>

              <span className="text-sm text-[#8C5A3C]">
                {totalTasks} tasks in your workspace
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#E3C3A3] md:right-10">
            <div className="absolute inset-8 rounded-full border border-[#E3C3A3]" />
            <div className="absolute inset-16 rounded-full border border-[#E3C3A3]" />
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            description="Across your workspace"
            icon={ListTodo}
            iconBg="bg-[#F0E0CE]"
            iconColor="text-[#8C5A3C]"
          />

          <StatCard
            title="Completed"
            value={completedTasks}
            description={`${completionRate}% completion rate`}
            icon={CheckCircle2}
            iconBg="bg-[#E3E9D8]"
            iconColor="text-[#718052]"
          />

          <StatCard
            title="In Progress"
            value={inProgressTasks}
            description="Currently being worked on"
            icon={Clock3}
            iconBg="bg-[#F5E1C8]"
            iconColor="text-[#B17A35]"
          />

          <StatCard
            title="High Priority"
            value={highPriorityTasks}
            description="Tasks needing attention"
            icon={AlertCircle}
            iconBg="bg-[#F2DCD5]"
            iconColor="text-[#A64B3C]"
          />
        </section>

        {/* Analytics section */}
        <section className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Task progress */}
          <div className="rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] p-6 md:p-7">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl">
                  Task Progress
                </h2>

                <p className="mt-1 text-sm text-[#8C5A3C]">
                  Completion across your workspace
                </p>
              </div>

              <div className="rounded-xl bg-[#F7E5D0] p-3">
                <TrendingUp size={20} />
              </div>
            </div>

            <div className="mb-7 flex items-end gap-3">
              <span className="font-serif text-5xl">
                {completionRate}%
              </span>

              <span className="mb-2 text-sm text-[#8C5A3C]">
                completed
              </span>
            </div>

            <div className="mb-7 h-3 overflow-hidden rounded-full bg-[#EBD8C4]">
              <div
                className="h-full rounded-full bg-[#718052] transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <div className="space-y-5">
              {statusBreakdown.map((item) => {
                const percentage =
                  totalTasks > 0
                    ? (item.count / totalTasks) * 100
                    : 0;

                return (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${item.color}`}
                        />

                        <span className="text-sm text-[#6F4536]">
                          {item.label}
                        </span>
                      </div>

                      <span className="text-sm font-semibold">
                        {item.count}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#F0E1D1]">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Priority breakdown */}
          <div className="rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] p-6 md:p-7">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl">
                  Priority Overview
                </h2>

                <p className="mt-1 text-sm text-[#8C5A3C]">
                  How work is distributed by priority
                </p>
              </div>

              <div className="rounded-xl bg-[#F7E5D0] p-3">
                <Activity size={20} />
              </div>
            </div>

            <div className="mb-8 flex h-4 overflow-hidden rounded-full bg-[#EBD8C4]">
              {priorityBreakdown.map((item) => {
                const percentage =
                  totalTasks > 0
                    ? (item.count / totalTasks) * 100
                    : 0;

                return (
                  <div
                    key={item.label}
                    className={`h-full ${item.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                );
              })}
            </div>

            <div className="space-y-5">
              {priorityBreakdown.map((item) => {
                const percentage =
                  totalTasks > 0
                    ? Math.round((item.count / totalTasks) * 100)
                    : 0;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3 w-3 rounded-full ${item.color}`}
                      />

                      <span className="text-sm text-[#6F4536]">
                        {item.label} Priority
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold">
                        {item.count}
                      </span>

                      <span className="w-10 text-right text-xs text-[#A17B5C]">
                        {percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl bg-[#F7E5D0] p-4">
              <p className="text-sm font-medium">
                {highPriorityTasks > 0
                  ? `${highPriorityTasks} high-priority task${highPriorityTasks > 1 ? "s" : ""} need attention.`
                  : "No high-priority tasks currently."}
              </p>

              <p className="mt-1 text-xs leading-5 text-[#8C5A3C]">
                Review your task list to keep important work on track.
              </p>
            </div>
          </div>
        </section>

        {/* Recent tasks and deadlines */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Recent tasks */}
          <div className="overflow-hidden rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] xl:col-span-2">
            <div className="flex items-center justify-between border-b border-[#E9D3BB] px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl">
                  Recent Tasks
                </h2>

                <p className="mt-1 text-sm text-[#8C5A3C]">
                  A quick look at your team's work
                </p>
              </div>

              <Link
                to="/admin/tasks"
                className="flex items-center gap-1 text-sm font-medium text-[#8C5A3C] hover:text-[#4B2E2B]"
              >
                View all
                <ChevronRight size={16} />
              </Link>
            </div>

            {recentTasks.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <ListTodo
                  size={35}
                  className="mx-auto text-[#C08552]"
                />

                <p className="mt-4 font-medium">
                  No tasks yet
                </p>

                <p className="mt-2 text-sm text-[#8C5A3C]">
                  Create your first task to get started.
                </p>

                {isAdmin() && (
                  <Link
                    to="/tasks/new"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4B2E2B] px-4 py-2.5 text-sm text-white"
                  >
                    <Plus size={16} />
                    Create Task
                  </Link>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#E9D3BB]">
                {recentTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex flex-col gap-3 px-6 py-5 transition hover:bg-[#FDF0E2] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold">
                        {task.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#8C5A3C]">
                        {getEmployee(task)}
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <StatusBadge status={getStatus(task)} />

                        <PriorityBadge priority={task.priority} />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#8C5A3C]">
                      <CalendarDays size={15} />
                      {formatDate(task.dueDate)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming deadlines */}
          <div className="rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0]">
            <div className="border-b border-[#E9D3BB] px-6 py-5">
              <h2 className="font-serif text-2xl">
                Upcoming Deadlines
              </h2>

              <p className="mt-1 text-sm text-[#8C5A3C]">
                Tasks that are still open
              </p>
            </div>

            <div className="p-6">
              {upcomingTasks.length === 0 ? (
                <div className="py-8 text-center">
                  <CheckCircle2
                    size={30}
                    className="mx-auto text-[#718052]"
                  />

                  <p className="mt-3 text-sm font-medium">
                    All caught up!
                  </p>

                  <p className="mt-1 text-xs text-[#8C5A3C]">
                    No open tasks with deadlines.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {upcomingTasks.map((task, index) => (
                    <div
                      key={task.id}
                      className="flex gap-3"
                    >
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            index === 0
                              ? "bg-[#F2DCD5] text-[#A64B3C]"
                              : "bg-[#F7E5D0] text-[#8C5A3C]"
                          }`}
                        >
                          <CalendarDays size={16} />
                        </div>

                        {index !== upcomingTasks.length - 1 && (
                          <div className="mt-2 h-7 w-px bg-[#E5CBB0]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {task.title}
                        </p>

                        <p className="mt-1 text-xs text-[#8C5A3C]">
                          {formatDate(task.dueDate)}
                        </p>

                        <p className="mt-1 text-xs text-[#A17B5C]">
                          Assigned to {getEmployee(task)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to="/admin/tasks"
                className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#E5CBB0] px-4 py-3 text-sm font-medium text-[#8C5A3C] transition hover:bg-[#F7E5D0]"
              >
                Manage deadlines
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E9D3BB] pt-6 text-xs text-[#A17B5C] sm:flex-row">
          <p>PulseWorks AI · Secure Enterprise Workspace</p>

          <p>Workspace overview</p>
        </footer>
      </main>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-2xl border border-[#E9D3BB] bg-[#FFF8F0] p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[#8C5A3C]">
            {title}
          </p>

          <p className="mt-3 font-serif text-4xl">
            {value}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${iconBg} ${iconColor}`}>
          <Icon size={20} />
        </div>
      </div>

      <p className="mt-4 text-xs text-[#A17B5C]">
        {description}
      </p>
    </div>
  );
}

export default AdminDashboard;
