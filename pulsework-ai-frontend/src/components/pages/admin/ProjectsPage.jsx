
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  FolderKanban,
  Settings,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  ChevronDown,
  ArrowUpRight,
  CircleCheck,
  Clock3,
  FolderOpen,
  MoreHorizontal,
} from "lucide-react";

const initialProjects = [
  {
    id: 1,
    name: "PulseWorks Platform",
    description:
      "Building a secure enterprise workspace for managing tasks, teams, and collaboration.",
    category: "Product Development",
    status: "In Progress",
    priority: "High",
    progress: 68,
    team: ["NB", "AK", "KS"],
    dueDate: "2026-12-20",
    color: "#8C5A3C",
    background: "#F1E0D0",
    tasksCompleted: 17,
    totalTasks: 25,
  },
  {
    id: 2,
    name: "Security Operations",
    description:
      "Improve security monitoring, incident response, and threat detection workflows.",
    category: "Cybersecurity",
    status: "In Progress",
    priority: "High",
    progress: 45,
    team: ["NB", "RM", "VP"],
    dueDate: "2027-01-15",
    color: "#718052",
    background: "#E5EAD9",
    tasksCompleted: 9,
    totalTasks: 20,
  },
  {
    id: 3,
    name: "Website Redesign",
    description:
      "Create a refreshed digital experience with a modern visual identity.",
    category: "Design",
    status: "Planning",
    priority: "Medium",
    progress: 15,
    team: ["KS", "AR"],
    dueDate: "2027-02-10",
    color: "#A56D42",
    background: "#F5E5D2",
    tasksCompleted: 3,
    totalTasks: 20,
  },
  {
    id: 4,
    name: "Cloud Infrastructure",
    description:
      "Prepare scalable cloud infrastructure and deployment workflows.",
    category: "Engineering",
    status: "Completed",
    priority: "Medium",
    progress: 100,
    team: ["AK", "VP"],
    dueDate: "2026-11-10",
    color: "#6C7D8D",
    background: "#E1E8ED",
    tasksCompleted: 12,
    totalTasks: 12,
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

const emptyProject = {
  name: "",
  description: "",
  category: "Product Development",
  status: "Planning",
  priority: "Medium",
  progress: 0,
  dueDate: "",
  tasksCompleted: 0,
  totalTasks: 0,
};

const projectColors = [
  { color: "#8C5A3C", background: "#F1E0D0" },
  { color: "#718052", background: "#E5EAD9" },
  { color: "#A56D42", background: "#F5E5D2" },
  { color: "#6C7D8D", background: "#E1E8ED" },
];

function formatDate(date) {
  if (!date) return "No deadline";

  return new Date(date + "T00:00:00").toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
}

function getStatusStyle(status) {
  if (status === "Completed") {
    return "bg-[#E3E9D8] text-[#53633D]";
  }

  if (status === "In Progress") {
    return "bg-[#F5E1C8] text-[#A56D42]";
  }

  return "bg-[#EBDDD5] text-[#8C5A3C]";
}

function getPriorityStyle(priority) {
  if (priority === "High") {
    return "bg-[#F2DCD5] text-[#A64B3C]";
  }

  if (priority === "Medium") {
    return "bg-[#F5E1C8] text-[#A56D42]";
  }

  return "bg-[#E3E9D8] text-[#53633D]";
}

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ProjectModal({
  project,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(
    project || emptyProject
  );

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter a project name.");
      return;
    }

    if (!form.dueDate) {
      setError("Please select a project deadline.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      progress: Number(form.progress),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#4B2E2B]/50 p-4"
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-xl rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] p-6 shadow-xl md:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-7 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C08552]">
              Project workspace
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              {project ? "Edit Project" : "Create Project"}
            </h2>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Organize a new initiative for your team.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#8C5A3C] hover:bg-[#F7E5D0]"
            aria-label="Close project form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Project Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Website Redesign"
              className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              placeholder="What is this project about?"
              className="w-full resize-none rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              >
                <option>Product Development</option>
                <option>Cybersecurity</option>
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Operations</option>
                <option>Research</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Priority
              </label>

              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              >
                <option>Planning</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Deadline
              </label>

              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Progress: {form.progress}%
            </label>

            <input
              type="range"
              name="progress"
              min="0"
              max="100"
              step="5"
              value={form.progress}
              onChange={handleChange}
              className="w-full accent-[#8C5A3C]"
            />

            <div className="flex justify-between text-xs text-[#A17B5C]">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-[#F2DCD5] px-4 py-3 text-sm text-[#A64B3C]">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5CBB0] px-5 py-3 text-sm font-medium text-[#8C5A3C] hover:bg-[#F7E5D0]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
            >
              {project ? "Save Changes" : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingProject, setDeletingProject] = useState(null);

  const totalProjects = projects.length;

  const activeProjects = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const completedProjects = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const planningProjects = projects.filter(
    (project) => project.status === "Planning"
  ).length;

  const filteredProjects = projects.filter((project) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      project.name.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText) ||
      project.category.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openCreateModal = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProject(null);
  };

  const handleSaveProject = (formData) => {
    if (editingProject) {
      setProjects((previous) =>
        previous.map((project) =>
          project.id === editingProject.id
            ? {
                ...project,
                ...formData,
              }
            : project
        )
      );
    } else {
      const colorIndex = projects.length % projectColors.length;
      const selectedColor = projectColors[colorIndex];

      const newProject = {
        ...formData,
        id: Date.now(),
        team: [],
        tasksCompleted: 0,
        totalTasks: 0,
        ...selectedColor,
      };

      setProjects((previous) => [
        newProject,
        ...previous,
      ]);
    }

    closeModal();
  };

  const handleDeleteProject = () => {
    if (!deletingProject) return;

    setProjects((previous) =>
      previous.filter(
        (project) => project.id !== deletingProject.id
      )
    );

    setDeletingProject(null);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FFF3E3] text-[#4B2E2B] md:grid md:grid-cols-[256px_minmax(0,1fr)]">

      {/* Sidebar */}
      <aside className="w-full min-w-0 border-b border-[#E9D5BE] bg-[#F7E5D0] md:sticky md:top-0 md:flex md:h-screen md:w-64 md:flex-col md:border-b-0 md:border-r">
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
          {navigation.map((item) => {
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
              <FolderKanban
                size={17}
                className="text-[#C08552]"
              />

              <p className="text-sm font-semibold">
                Project Workspace
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#8C5A3C]">
              Bring your team's goals and work together.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="w-full min-w-0 px-5 py-7 md:px-10 md:py-10">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C08552]">
              Plan, organize, deliver
            </p>

            <h1 className="font-serif text-3xl md:text-4xl">
              Projects
            </h1>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Track initiatives and keep your team aligned.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4B2E2B] px-5 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
          >
            <Plus size={17} />
            Create Project
          </button>
        </header>

        {/* Project overview banner */}
        <section className="mb-8 flex flex-col justify-between gap-6 rounded-3xl border border-[#E9D3BB] bg-[#F7E5D0] p-7 md:flex-row md:items-center md:p-9">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A56D42]">
              Workspace overview
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Big ideas,
              <br />
              <span className="italic text-[#C08552]">
                organized work.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-[#6F4536]">
              Turn goals into projects, bring the right people
              together, and keep progress moving.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-[#4B2E2B] text-[#FFF3E3]">
            <FolderKanban size={42} strokeWidth={1.5} />
          </div>
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <ProjectStat
            title="Total Projects"
            value={totalProjects}
            icon={FolderOpen}
            description="All workspace projects"
            iconBg="bg-[#F0E0CE]"
            iconColor="text-[#8C5A3C]"
          />

          <ProjectStat
            title="In Progress"
            value={activeProjects}
            icon={Clock3}
            description="Currently underway"
            iconBg="bg-[#F5E1C8]"
            iconColor="text-[#A56D42]"
          />

          <ProjectStat
            title="Completed"
            value={completedProjects}
            icon={CircleCheck}
            description="Successfully delivered"
            iconBg="bg-[#E3E9D8]"
            iconColor="text-[#718052]"
          />

          <ProjectStat
            title="Planning"
            value={planningProjects}
            icon={CalendarDays}
            description="Waiting to get started"
            iconBg="bg-[#EBDDD5]"
            iconColor="text-[#8C5A3C]"
          />
        </section>

        {/* Project list */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl">
                Project Board
              </h2>

              <p className="mt-1 text-sm text-[#8C5A3C]">
                {filteredProjects.length} projects displayed
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search projects..."
                  className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF8F0] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#C08552] sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                className="rounded-xl border border-[#E5CBB0] bg-[#FFF8F0] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              >
                <option value="All">All Projects</option>
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] px-6 py-16 text-center">
              <FolderOpen
                size={42}
                className="mx-auto text-[#C08552]"
              />

              <h3 className="mt-4 font-serif text-2xl">
                No projects found
              </h3>

              <p className="mt-2 text-sm text-[#8C5A3C]">
                Try another search or create a project.
              </p>

              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm text-[#FFF3E3]"
              >
                Create Project
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] transition hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Card accent */}
                  <div
                    className="h-2"
                    style={{
                      backgroundColor: project.color,
                    }}
                  />

                  <div className="p-6">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{
                          backgroundColor: project.background,
                          color: project.color,
                        }}
                      >
                        <FolderKanban size={23} />
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(project)}
                          className="rounded-lg p-2 text-[#8C5A3C] transition hover:bg-[#F7E5D0]"
                          aria-label={`Edit ${project.name}`}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeletingProject(project)}
                          className="rounded-lg p-2 text-[#A64B3C] transition hover:bg-[#F2DCD5]"
                          aria-label={`Delete ${project.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#F1E0D0] px-3 py-1 text-[10px] font-semibold text-[#8C5A3C]">
                          {project.category}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-semibold ${getStatusStyle(project.status)}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl">
                        {project.name}
                      </h3>

                      <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#8C5A3C]">
                        {project.description}
                      </p>
                    </div>

                    {/* Progress */}
                    <div className="mb-5 rounded-2xl bg-[#F7E5D0] p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-medium text-[#6F4536]">
                          Project progress
                        </p>

                        <p className="font-serif text-xl">
                          {project.progress}%
                        </p>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-[#E5CBB0]">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${project.progress}%`,
                            backgroundColor: project.color,
                          }}
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between text-xs text-[#8C5A3C]">
                        <span>
                          {project.tasksCompleted} of{" "}
                          {project.totalTasks} tasks
                        </span>

                        <span>
                          {project.totalTasks > 0
                            ? Math.round(
                                (project.tasksCompleted /
                                  project.totalTasks) *
                                  100
                              )
                            : 0}
                          % tasks done
                        </span>
                      </div>
                    </div>

                    {/* Footer details */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E9D3BB] pt-5">
                      <div>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A17B5C]">
                          Team
                        </p>

                        <div className="flex items-center">
                          {project.team.length > 0 ? (
                            project.team.map((member, index) => (
                              <div
                                key={`${project.id}-${member}`}
                                className={`-ml-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FFF8F0] text-[10px] font-semibold text-[#4B2E2B] first:ml-0 ${
                                  index % 2 === 0
                                    ? "bg-[#E9D3BB]"
                                    : "bg-[#DDE3CE]"
                                }`}
                                title={member}
                              >
                                {member}
                              </div>
                            ))
                          ) : (
                            <span className="text-xs text-[#A17B5C]">
                              No members
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A17B5C]">
                          Deadline
                        </p>

                        <div className="flex items-center justify-end gap-1.5 text-xs text-[#8C5A3C]">
                          <CalendarDays size={14} />
                          {formatDate(project.dueDate)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(project.priority)}`}
                      >
                        {project.priority} priority
                      </span>

                      <button
                        type="button"
                        onClick={() => openEditModal(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C5A3C] transition hover:text-[#4B2E2B]"
                      >
                        Manage project
                        <ArrowUpRight size={15} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E9D3BB] pt-6 text-xs text-[#A17B5C] sm:flex-row">
          <p>PulseWorks AI · Secure Enterprise Workspace</p>
          <p>Project Board</p>
        </footer>
      </main>

      {/* Create / Edit project modal */}
      {modalOpen && (
        <ProjectModal
          project={editingProject}
          onClose={closeModal}
          onSave={handleSaveProject}
        />
      )}

      {/* Delete confirmation */}
      {deletingProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B2E2B]/50 p-4"
          onClick={() => setDeletingProject(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] p-7 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2DCD5] text-[#A64B3C]">
              <Trash2 size={22} />
            </div>

            <h2 className="font-serif text-2xl">
              Delete project?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#8C5A3C]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#4B2E2B]">
                {deletingProject.name}
              </span>
              ?
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeletingProject(null)}
                className="rounded-xl border border-[#E5CBB0] px-5 py-3 text-sm font-medium text-[#8C5A3C] hover:bg-[#F7E5D0]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteProject}
                className="rounded-xl bg-[#A64B3C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#84392E]"
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectStat({
  title,
  value,
  icon: Icon,
  description,
  iconBg,
  iconColor,
}) {
  return (
    <div className="rounded-2xl border border-[#E9D3BB] bg-[#FFF8F0] p-5 transition hover:shadow-sm">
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

export default ProjectsPage;
