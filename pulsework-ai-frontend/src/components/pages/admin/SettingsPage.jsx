
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  FolderKanban,
  Settings,
  UserRound,
  Building2,
  Bell,
  ShieldCheck,
  Palette,
  Save,
  Check,
  LockKeyhole,
  Eye,
  EyeOff,
  ChevronRight,
  Globe,
  Mail,
  BriefcaseBusiness,
} from "lucide-react";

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

const initialSettings = {
  workspaceName: "PulseWorks AI",
  workspaceDescription:
    "A secure workspace for teams to organize tasks and collaborate.",
  timezone: "Asia/Kolkata",

  fullName: "Neethu Biju",
  email: "admin@pulseworks.ai",
  jobTitle: "Workspace Administrator",

  emailNotifications: true,
  taskNotifications: true,
  projectNotifications: true,
  weeklySummary: false,

  compactLayout: false,
  twoFactor: false,
};

const settingSections = [
  {
    id: "workspace",
    label: "Workspace",
    icon: Building2,
  },
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: Palette,
  },
  {
    id: "security",
    label: "Security",
    icon: ShieldCheck,
  },
];

function SettingsPage() {
  const [settings, setSettings] = useState(initialSettings);
  const [activeSection, setActiveSection] = useState("workspace");

  const [savedMessage, setSavedMessage] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] =
    useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [passwordMessage, setPasswordMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setSavedMessage(false);
  };

  const handleSaveSettings = (event) => {
    event.preventDefault();

    setSavedMessage(true);

    // Frontend only.
    // These settings will later be saved through the backend API.
  };

  const handlePasswordChange = (event) => {
    event.preventDefault();

    setPasswordMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("The passwords do not match.");
      return;
    }

    setPasswordMessage(
      "Password form validated. Connect authentication backend to update your password."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const activeSectionDetails = settingSections.find(
    (section) => section.id === activeSection
  );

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
              <ShieldCheck
                size={17}
                className="text-[#C08552]"
              />

              <p className="text-sm font-semibold">
                Workspace Settings
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-[#8C5A3C]">
              Customize your workspace and account preferences.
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
              Workspace preferences
            </p>

            <h1 className="font-serif text-3xl md:text-4xl">
              Settings
            </h1>

            <p className="mt-2 text-sm text-[#8C5A3C]">
              Manage your workspace, account, and security.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveSettings}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#4B2E2B] px-5 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
          >
            {savedMessage ? (
              <>
                <Check size={17} />
                Saved
              </>
            ) : (
              <>
                <Save size={17} />
                Save Changes
              </>
            )}
          </button>
        </header>

        {/* Settings layout */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[240px_minmax(0,1fr)]">

          {/* Settings navigation */}
          <aside className="rounded-2xl border border-[#E9D3BB] bg-[#FFF8F0] p-3">
            <p className="px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A17B5C]">
              Preferences
            </p>

            <nav className="flex gap-2 overflow-x-auto xl:flex-col xl:overflow-visible">
              {settingSections.map((section) => {
                const Icon = section.icon;
                const isActive =
                  activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(section.id);
                      setSavedMessage(false);
                    }}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#F1E0CE] text-[#4B2E2B]"
                        : "text-[#8C5A3C] hover:bg-[#F7E5D0]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} />
                      {section.label}
                    </span>

                    {isActive && (
                      <ChevronRight
                        size={16}
                        className="hidden xl:block"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Settings form */}
          <form
            onSubmit={handleSaveSettings}
            className="min-w-0 space-y-6"
          >
            {/* Section heading */}
            <div className="rounded-2xl border border-[#E9D3BB] bg-[#F7E5D0] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A56D42]">
                Configuration
              </p>

              <h2 className="mt-2 font-serif text-2xl">
                {activeSectionDetails?.label}
              </h2>

              <p className="mt-2 text-sm text-[#8C5A3C]">
                {activeSection === "workspace" &&
                  "Manage the identity and general preferences of your workspace."}

                {activeSection === "profile" &&
                  "Update your personal information and administrator profile."}

                {activeSection === "notifications" &&
                  "Choose which updates you want to receive."}

                {activeSection === "appearance" &&
                  "Adjust the way your workspace is displayed."}

                {activeSection === "security" &&
                  "Manage account security and authentication preferences."}
              </p>
            </div>

            {/* Workspace */}
            {activeSection === "workspace" && (
              <SettingsCard
                title="Workspace Information"
                description="Details about your PulseWorks workspace."
                icon={Building2}
              >
                <SettingsField
                  label="Workspace Name"
                  description="The name displayed across your workspace."
                >
                  <input
                    name="workspaceName"
                    value={settings.workspaceName}
                    onChange={handleChange}
                    className="settings-input"
                  />
                </SettingsField>

                <SettingsField
                  label="Description"
                  description="A short introduction to your workspace."
                >
                  <textarea
                    name="workspaceDescription"
                    value={settings.workspaceDescription}
                    onChange={handleChange}
                    rows={3}
                    className="settings-input resize-none"
                  />
                </SettingsField>

                <SettingsField
                  label="Timezone"
                  description="Used for task deadlines and activity timestamps."
                >
                  <div className="relative">
                    <Globe
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                    />

                    <select
                      name="timezone"
                      value={settings.timezone}
                      onChange={handleChange}
                      className="settings-input pl-11"
                    >
                      <option value="Asia/Kolkata">
                        India Standard Time (IST)
                      </option>
                      <option value="Asia/Dubai">
                        Gulf Standard Time
                      </option>
                      <option value="Europe/London">
                        Greenwich Mean Time
                      </option>
                      <option value="America/New_York">
                        Eastern Time
                      </option>
                      <option value="UTC">
                        Coordinated Universal Time
                      </option>
                    </select>
                  </div>
                </SettingsField>
              </SettingsCard>
            )}

            {/* Profile */}
            {activeSection === "profile" && (
              <>
                <SettingsCard
                  title="Personal Information"
                  description="Your details within the workspace."
                  icon={UserRound}
                >
                  <div className="mb-6 flex items-center gap-4 rounded-2xl bg-[#F7E5D0] p-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#8C5A3C] font-serif text-xl text-[#FFF3E3]">
                      NB
                    </div>

                    <div>
                      <p className="font-semibold">
                        {settings.fullName}
                      </p>

                      <p className="mt-1 text-xs text-[#8C5A3C]">
                        Workspace Administrator
                      </p>
                    </div>
                  </div>

                  <SettingsField label="Full Name">
                    <input
                      name="fullName"
                      value={settings.fullName}
                      onChange={handleChange}
                      className="settings-input"
                    />
                  </SettingsField>

                  <SettingsField label="Email Address">
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                      />

                      <input
                        type="email"
                        name="email"
                        value={settings.email}
                        onChange={handleChange}
                        className="settings-input pl-11"
                      />
                    </div>
                  </SettingsField>

                  <SettingsField label="Job Title">
                    <div className="relative">
                      <BriefcaseBusiness
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                      />

                      <input
                        name="jobTitle"
                        value={settings.jobTitle}
                        onChange={handleChange}
                        className="settings-input pl-11"
                      />
                    </div>
                  </SettingsField>
                </SettingsCard>
              </>
            )}

            {/* Notifications */}
            {activeSection === "notifications" && (
              <SettingsCard
                title="Notification Preferences"
                description="Control the updates you receive."
                icon={Bell}
              >
                <ToggleSetting
                  title="Email Notifications"
                  description="Receive workspace updates through email."
                  checked={settings.emailNotifications}
                  onChange={() =>
                    setSettings((previous) => ({
                      ...previous,
                      emailNotifications:
                        !previous.emailNotifications,
                    }))
                  }
                />

                <ToggleSetting
                  title="Task Updates"
                  description="Get notified when tasks are assigned or updated."
                  checked={settings.taskNotifications}
                  onChange={() =>
                    setSettings((previous) => ({
                      ...previous,
                      taskNotifications:
                        !previous.taskNotifications,
                    }))
                  }
                />

                <ToggleSetting
                  title="Project Updates"
                  description="Receive notifications about project progress."
                  checked={settings.projectNotifications}
                  onChange={() =>
                    setSettings((previous) => ({
                      ...previous,
                      projectNotifications:
                        !previous.projectNotifications,
                    }))
                  }
                />

                <ToggleSetting
                  title="Weekly Summary"
                  description="Receive a weekly overview of workspace activity."
                  checked={settings.weeklySummary}
                  onChange={() =>
                    setSettings((previous) => ({
                      ...previous,
                      weeklySummary:
                        !previous.weeklySummary,
                    }))
                  }
                />
              </SettingsCard>
            )}

            {/* Appearance */}
            {activeSection === "appearance" && (
              <SettingsCard
                title="Display Preferences"
                description="Customize your workspace interface."
                icon={Palette}
              >
                <div className="mb-6">
                  <p className="text-sm font-semibold">
                    Workspace Theme
                  </p>

                  <p className="mt-1 text-xs text-[#A17B5C]">
                    Your current PulseWorks color palette.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      "#FFF3E3",
                      "#F7E5D0",
                      "#C08552",
                      "#8C5A3C",
                    ].map((color) => (
                      <div
                        key={color}
                        className="flex items-center gap-2 rounded-xl border border-[#E9D3BB] bg-[#FFF3E3] p-3"
                      >
                        <div
                          className="h-6 w-6 rounded-full border border-[#4B2E2B]/10"
                          style={{
                            backgroundColor: color,
                          }}
                        />

                        <span className="text-xs">
                          {color}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <ToggleSetting
                  title="Compact Layout"
                  description="Reduce spacing to display more content on screen."
                  checked={settings.compactLayout}
                  onChange={() =>
                    setSettings((previous) => ({
                      ...previous,
                      compactLayout:
                        !previous.compactLayout,
                    }))
                  }
                />

                <div className="mt-5 rounded-xl bg-[#F7E5D0] p-4">
                  <p className="text-sm font-medium">
                    Theme preview
                  </p>

                  <div className="mt-3 flex gap-2">
                    <div className="h-10 flex-1 rounded-lg bg-[#4B2E2B]" />
                    <div className="h-10 flex-1 rounded-lg bg-[#8C5A3C]" />
                    <div className="h-10 flex-1 rounded-lg bg-[#C08552]" />
                    <div className="h-10 flex-1 rounded-lg bg-[#D2CF9A]" />
                  </div>
                </div>
              </SettingsCard>
            )}

            {/* Security */}
            {activeSection === "security" && (
              <>
                <SettingsCard
                  title="Account Security"
                  description="Protect your workspace account."
                  icon={ShieldCheck}
                >
                  <ToggleSetting
                    title="Two-Factor Authentication"
                    description="Add an additional verification step when signing in."
                    checked={settings.twoFactor}
                    onChange={() =>
                      setSettings((previous) => ({
                        ...previous,
                        twoFactor: !previous.twoFactor,
                      }))
                    }
                  />

                  <div className="mt-5 rounded-xl border border-[#E9D3BB] bg-[#F7E5D0] p-4">
                    <div className="flex items-start gap-3">
                      <LockKeyhole
                        size={18}
                        className="mt-0.5 text-[#8C5A3C]"
                      />

                      <div>
                        <p className="text-sm font-semibold">
                          Authentication status
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[#8C5A3C]">
                          This is a frontend demonstration.
                          Authentication and two-factor
                          verification will be connected
                          when the backend is implemented.
                        </p>
                      </div>
                    </div>
                  </div>
                </SettingsCard>

                <SettingsCard
                  title="Change Password"
                  description="Update your account password."
                  icon={LockKeyhole}
                >
                  <form
                    onSubmit={handlePasswordChange}
                    className="space-y-5"
                  >
                    <SettingsField label="Current Password">
                      <div className="relative">
                        <input
                          type={
                            showCurrentPassword
                              ? "text"
                              : "password"
                          }
                          value={currentPassword}
                          onChange={(event) =>
                            setCurrentPassword(
                              event.target.value
                            )
                          }
                          className="settings-input pr-12"
                          placeholder="Enter current password"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowCurrentPassword(
                              (previous) => !previous
                            )
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                          aria-label="Toggle current password visibility"
                        >
                          {showCurrentPassword ? (
                            <EyeOff size={17} />
                          ) : (
                            <Eye size={17} />
                          )}
                        </button>
                      </div>
                    </SettingsField>

                    <SettingsField label="New Password">
                      <div className="relative">
                        <input
                          type={
                            showNewPassword
                              ? "text"
                              : "password"
                          }
                          value={newPassword}
                          onChange={(event) =>
                            setNewPassword(
                              event.target.value
                            )
                          }
                          className="settings-input pr-12"
                          placeholder="At least 8 characters"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            setShowNewPassword(
                              (previous) => !previous
                            )
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A17B5C]"
                          aria-label="Toggle new password visibility"
                        >
                          {showNewPassword ? (
                            <EyeOff size={17} />
                          ) : (
                            <Eye size={17} />
                          )}
                        </button>
                      </div>
                    </SettingsField>

                    <SettingsField label="Confirm New Password">
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(event) =>
                          setConfirmPassword(
                            event.target.value
                          )
                        }
                        className="settings-input"
                        placeholder="Re-enter new password"
                      />
                    </SettingsField>

                    {passwordMessage && (
                      <p className="rounded-xl bg-[#F1E0CE] p-3 text-sm text-[#8C5A3C]">
                        {passwordMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
                    >
                      Update Password
                    </button>
                  </form>
                </SettingsCard>
              </>
            )}

            {/* Save area */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9D3BB] bg-[#F7E5D0] p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold">
                  {savedMessage
                    ? "Changes saved in this session"
                    : "Have you made changes?"}
                </p>

                <p className="mt-1 text-xs text-[#8C5A3C]">
                  {savedMessage
                    ? "Backend persistence will be added later."
                    : "Save your preferences before leaving."}
                </p>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4B2E2B] px-5 py-3 text-sm font-medium text-[#FFF3E3] transition hover:bg-[#8C5A3C]"
              >
                <Save size={16} />
                Save Settings
              </button>
            </div>
          </form>
        </div>

        <footer className="mt-10 border-t border-[#E9D3BB] pt-6 text-xs text-[#A17B5C]">
          PulseWorks AI · Workspace Settings
        </footer>
      </main>
    </div>
  );
}

function SettingsCard({
  title,
  description,
  icon: Icon,
  children,
}) {
  return (
    <section className="rounded-2xl border border-[#E9D3BB] bg-[#FFF8F0] p-6 md:p-7">
      <div className="mb-6 flex items-start gap-3 border-b border-[#E9D3BB] pb-5">
        <div className="rounded-xl bg-[#F1E0CE] p-3 text-[#8C5A3C]">
          <Icon size={20} />
        </div>

        <div>
          <h3 className="font-serif text-xl">
            {title}
          </h3>

          <p className="mt-1 text-sm text-[#8C5A3C]">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {children}
      </div>
    </section>
  );
}

function SettingsField({
  label,
  description,
  children,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">
        {label}
      </label>

      {children}

      {description && (
        <p className="mt-2 text-xs leading-5 text-[#A17B5C]">
          {description}
        </p>
      )}
    </div>
  );
}

function ToggleSetting({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E9D3BB] pb-5 last:border-b-0 last:pb-0">
      <div>
        <p className="text-sm font-semibold">
          {title}
        </p>

        <p className="mt-1 text-xs leading-5 text-[#A17B5C]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked
            ? "bg-[#8C5A3C]"
            : "bg-[#D8C2AC]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default SettingsPage;
