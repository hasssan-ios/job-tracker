import { BarChart3, BriefcaseBusiness, History, LogOut, PlusCircle } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle.jsx";

const menuItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "jobs", label: "Applications", icon: BriefcaseBusiness },
  { id: "timeline", label: "Timeline", icon: History }
];

const Sidebar = ({ activeSection, onSectionChange, onNewJob, onLogout }) => {
  return (
    <aside className="panel flex h-full flex-col p-4 lg:sticky lg:top-6">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Career Flow</p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Job Tracker</h1>
        </div>
        <ThemeToggle />
      </div>

      <button type="button" className="btn-primary mt-6 w-full gap-2" onClick={onNewJob}>
        <PlusCircle size={18} />
        Add Job
      </button>

      <nav className="mt-6 space-y-2">
        {menuItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSectionChange(id)}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? "bg-brand-500 text-white shadow-soft"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl bg-slate-100 p-4 dark:bg-slate-800/70">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">Stay consistent</p>
        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
          Track each status update so your pipeline stays clear and easy to review.
        </p>
        <button
          type="button"
          onClick={onLogout}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-rose-500 transition hover:text-rose-600"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
