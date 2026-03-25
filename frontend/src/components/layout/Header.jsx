import { SlidersHorizontal } from "lucide-react";

const Header = ({ user, statsFilter, onStatsFilterChange }) => {
  return (
    <header className="panel flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
          {user?.name ? `${user.name}'s dashboard` : "Your dashboard"}
        </h2>
      </div>

      <div className="flex flex-col gap-3 md:w-52 md:flex-row">
        <label className="relative md:w-44">
          <SlidersHorizontal
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <select
            value={statsFilter}
            onChange={(event) => onStatsFilterChange(event.target.value)}
            className="input appearance-none pl-11"
          >
            <option value="All">All stats</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>
        </label>
      </div>
    </header>
  );
};

export default Header;
