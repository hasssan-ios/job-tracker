const JobFilters = ({ statusFilter, onStatusFilterChange, search, onSearchChange, clearFilters }) => {
  return (
    <div className="panel flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Application Pipeline</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Search across companies, roles, and notes, or focus on a specific stage.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search applications"
          className="input sm:w-64"
        />
        <select value={statusFilter} onChange={(event) => onStatusFilterChange(event.target.value)} className="input sm:w-44">
          <option value="All">All status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Offer">Offer</option>
        </select>
        <button type="button" className="btn-secondary" onClick={clearFilters}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default JobFilters;
