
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
  MoreHorizontal,
  Mail,
  BriefcaseBusiness,
  UserRound,
  Pencil,
  Trash2,
  X,
  UserPlus,
  UsersRound,
  CircleCheck,
  UserX,
  ChevronDown,
} from "lucide-react";

const initialEmployees = [
  {
    id: 1,
    name: "Neethu Biju",
    email: "neethu@pulseworks.ai",
    role: "Admin",
    department: "Cybersecurity",
    status: "Active",
    joinedDate: "2026-01-12",
    color: "bg-[#E9D3BB]",
  },
  {
    id: 2,
    name: "Arun Kumar",
    email: "arun@pulseworks.ai",
    role: "Developer",
    department: "Engineering",
    status: "Active",
    joinedDate: "2026-02-05",
    color: "bg-[#DDE3CE]",
  },
  {
    id: 3,
    name: "Kavya S",
    email: "kavya@pulseworks.ai",
    role: "UI/UX Designer",
    department: "Design",
    status: "Active",
    joinedDate: "2026-02-18",
    color: "bg-[#F1D9CF]",
  },
  {
    id: 4,
    name: "Damon M",
    email: "damon@pulseworks.ai",
    role: "Security Analyst",
    department: "Cybersecurity",
    status: "Inactive",
    joinedDate: "2026-03-01",
    color: "bg-[#E7DCCB]",
  },
  {
    id: 5,
    name: "Ananya R",
    email: "ananya@pulseworks.ai",
    role: "Project Manager",
    department: "Management",
    status: "Active",
    joinedDate: "2026-03-10",
    color: "bg-[#E3D9E8]",
  },
  {
    id: 6,
    name: "Maya P",
    email: "maya@pulseworks.ai",
    role: "Backend Developer",
    department: "Engineering",
    status: "Active",
    joinedDate: "2026-03-15",
    color: "bg-[#D8E5E6]",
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

const emptyForm = {
  name: "",
  email: "",
  role: "Employee",
  department: "Engineering",
  status: "Active",
};

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatDate(date) {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function EmployeeModal({
  employee,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(
    employee || emptyForm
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
      setError("Please enter the employee's name.");
      return;
    }

    if (!form.email.trim()) {
      setError("Please enter an email address.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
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
              Team management
            </p>

            <h2 className="mt-2 font-serif text-3xl">
              {employee ? "Edit Employee" : "Add Employee"}
            </h2>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Enter the employee's workspace details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-[#8C5A3C] transition hover:bg-[#F7E5D0]"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Full Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter employee name"
              className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none transition focus:border-[#C08552]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="employee@pulseworks.ai"
              className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none transition focus:border-[#C08552]"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Role
              </label>

              <div className="relative">
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 pr-10 text-sm outline-none focus:border-[#C08552]"
                >
                  <option>Admin</option>
                  <option>Project Manager</option>
                  <option>Developer</option>
                  <option>Backend Developer</option>
                  <option>Frontend Developer</option>
                  <option>UI/UX Designer</option>
                  <option>Security Analyst</option>
                  <option>Employee</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8C5A3C]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Department
              </label>

              <div className="relative">
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 pr-10 text-sm outline-none focus:border-[#C08552]"
                >
                  <option>Engineering</option>
                  <option>Cybersecurity</option>
                  <option>Design</option>
                  <option>Management</option>
                  <option>Marketing</option>
                  <option>Human Resources</option>
                  <option>Operations</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8C5A3C]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Account Status
            </label>

            <div className="relative">
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full appearance-none rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 pr-10 text-sm outline-none focus:border-[#C08552]"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#8C5A3C]"
              />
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
              className="rounded-xl border border-[#E5CBB0] px-5 py-3 text-sm font-medium text-[#8C5A3C] transition hover:bg-[#F7E5D0]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
            >
              {employee ? "Save Changes" : "Add Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EmployeesPage() {
  const [employees, setEmployees] = useState(initialEmployees);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [deleteEmployee, setDeleteEmployee] = useState(null);

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText) ||
      employee.role.toLowerCase().includes(searchText) ||
      employee.department.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" ||
      employee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openAddModal = () => {
    setEditingEmployee(null);
    setModalOpen(true);
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingEmployee(null);
  };

  const handleSaveEmployee = (formData) => {
    if (editingEmployee) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editingEmployee.id
            ? {
                ...employee,
                ...formData,
              }
            : employee
        )
      );
    } else {
      const newEmployee = {
        ...formData,
        id: Date.now(),
        joinedDate: new Date().toISOString().slice(0, 10),
        color: "bg-[#E9D3BB]",
      };

      setEmployees((previous) => [
        newEmployee,
        ...previous,
      ]);
    }

    closeModal();
  };

  const handleDeleteEmployee = () => {
    if (!deleteEmployee) return;

    setEmployees((previous) =>
      previous.filter(
        (employee) => employee.id !== deleteEmployee.id
      )
    );

    setDeleteEmployee(null);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FFF3E3] text-[#4B2E2B] md:grid md:grid-cols-[256px_minmax(0,1fr)]">

      {/* Sidebar */}
      <aside className="w-full min-w-0 border-b border-[#E9D5BE] bg-[#F7E5D0] md:sticky md:top-0 md:flex md:h-screen md:flex-col md:border-b-0 md:border-r">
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
              <UsersRound size={17} className="text-[#C08552]" />

              <p className="text-sm font-semibold">
                Team Workspace
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#8C5A3C]">
              Keep your team organized and connected.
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
              People and permissions
            </p>

            <h1 className="font-serif text-3xl md:text-4xl">
              Employees
            </h1>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Manage your team members and their workspace access.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4B2E2B] px-5 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
          >
            <Plus size={17} />
            Add Employee
          </button>
        </header>

        {/* Welcome banner */}
        <section className="mb-8 flex flex-col justify-between gap-5 rounded-3xl border border-[#E9D3BB] bg-[#F7E5D0] p-7 md:flex-row md:items-center md:p-9">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A56D42]">
              Your people
            </p>

            <h2 className="font-serif text-3xl md:text-4xl">
              Great work starts
              <br />
              <span className="italic text-[#C08552]">
                with great teams.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-[#6F4536]">
              Organize employee details, assign roles, and keep
              your workspace team up to date.
            </p>
          </div>

          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-[#4B2E2B] text-[#FFF3E3]">
            <UsersRound size={42} strokeWidth={1.5} />
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <EmployeeStat
            title="Total Employees"
            value={totalEmployees}
            icon={UsersRound}
            iconBg="bg-[#F0E0CE]"
            iconColor="text-[#8C5A3C]"
            description="Team members in workspace"
          />

          <EmployeeStat
            title="Active Members"
            value={activeEmployees}
            icon={CircleCheck}
            iconBg="bg-[#E3E9D8]"
            iconColor="text-[#718052]"
            description="Currently active"
          />

          <EmployeeStat
            title="Inactive Members"
            value={inactiveEmployees}
            icon={UserX}
            iconBg="bg-[#F2DCD5]"
            iconColor="text-[#A64B3C]"
            description="Inactive accounts"
          />

          <EmployeeStat
            title="Departments"
            value={departments}
            icon={BriefcaseBusiness}
            iconBg="bg-[#F5E1C8]"
            iconColor="text-[#B17A35]"
            description="Departments represented"
          />
        </section>

        {/* Employee directory */}
        <section className="overflow-hidden rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0]">

          {/* Directory header */}
          <div className="border-b border-[#E9D3BB] p-6">
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl">
                  Team Directory
                </h2>

                <p className="mt-1 text-sm text-[#8C5A3C]">
                  {filteredEmployees.length} employees displayed
                </p>
              </div>

              <button
                type="button"
                onClick={openAddModal}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#8C5A3C] transition hover:text-[#4B2E2B]"
              >
                <UserPlus size={17} />
                Add a member
              </button>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                />

                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search name, email, role..."
                  className="w-full rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#C08552]"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
                className="rounded-xl border border-[#E5CBB0] bg-[#FFF3E3] px-4 py-3 text-sm outline-none focus:border-[#C08552]"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Employee cards */}
          {filteredEmployees.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <Users
                size={40}
                className="mx-auto text-[#C08552]"
              />

              <h3 className="mt-4 font-serif text-2xl">
                No employees found
              </h3>

              <p className="mt-2 text-sm text-[#8C5A3C]">
                Try another search or add a new employee.
              </p>

              <button
                type="button"
                onClick={openAddModal}
                className="mt-5 rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm text-white"
              >
                Add Employee
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredEmployees.map((employee) => (
                <article
                  key={employee.id}
                  className="group rounded-2xl border border-[#E9D3BB] bg-[#FFF3E3] p-5 transition hover:-translate-y-0.5 hover:border-[#D6B38F] hover:shadow-sm"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl font-serif text-xl font-semibold text-[#4B2E2B] ${employee.color}`}
                    >
                      {getInitials(employee.name)}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(employee)}
                        className="rounded-lg p-2 text-[#8C5A3C] transition hover:bg-[#EBD4BC]"
                        aria-label={`Edit ${employee.name}`}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteEmployee(employee)}
                        className="rounded-lg p-2 text-[#A64B3C] transition hover:bg-[#F2DCD5]"
                        aria-label={`Delete ${employee.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-xl">
                        {employee.name}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                          employee.status === "Active"
                            ? "bg-[#E3E9D8] text-[#53633D]"
                            : "bg-[#F2DCD5] text-[#A64B3C]"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-[#8C5A3C]">
                      {employee.role}
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-[#E9D3BB] pt-4">
                    <div className="flex items-center gap-2 text-xs text-[#8C5A3C]">
                      <Mail size={15} />
                      <span className="break-all">
                        {employee.email}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#8C5A3C]">
                      <BriefcaseBusiness size={15} />
                      {employee.department}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#A17B5C]">
                      <UserRound size={15} />
                      Joined {formatDate(employee.joinedDate)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E9D3BB] pt-6 text-xs text-[#A17B5C] sm:flex-row">
          <p>PulseWorks AI · Secure Enterprise Workspace</p>
          <p>Team Directory</p>
        </footer>
      </main>

      {/* Add / Edit modal */}
      {modalOpen && (
        <EmployeeModal
          employee={editingEmployee}
          onClose={closeModal}
          onSave={handleSaveEmployee}
        />
      )}

      {/* Delete confirmation */}
      {deleteEmployee && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B2E2B]/50 p-4"
          onClick={() => setDeleteEmployee(null)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E9D3BB] bg-[#FFF8F0] p-7 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2DCD5] text-[#A64B3C]">
              <Trash2 size={22} />
            </div>

            <h2 className="font-serif text-2xl">
              Remove employee?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#8C5A3C]">
              Are you sure you want to remove{" "}
              <span className="font-semibold text-[#4B2E2B]">
                {deleteEmployee.name}
              </span>{" "}
              from this workspace?
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setDeleteEmployee(null)}
                className="rounded-xl border border-[#E5CBB0] px-5 py-3 text-sm font-medium text-[#8C5A3C] hover:bg-[#F7E5D0]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteEmployee}
                className="rounded-xl bg-[#A64B3C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#84392E]"
              >
                Remove Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EmployeeStat({
  title,
  value,
  icon: Icon,
  iconBg,
  iconColor,
  description,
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

export default EmployeesPage;
