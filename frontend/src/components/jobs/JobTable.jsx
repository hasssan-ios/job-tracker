import { Pencil, Trash2 } from "lucide-react";
import { formatDisplayDate, getStatusBadgeClass } from "../../utils/helpers.js";

const JobTable = ({ jobs, onEdit, onDelete }) => {
  return (
    <div className="panel hidden overflow-hidden lg:block">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900/60">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Company</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Role</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Applied</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Notes</th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {jobs.map((job) => (
              <tr key={job._id} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-900/50">
                <td className="px-6 py-5 text-sm font-semibold text-slate-900 dark:text-white">{job.company}</td>
                <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-300">{job.role}</td>
                <td className="px-6 py-5">
                  <span className={getStatusBadgeClass(job.status)}>{job.status}</span>
                </td>
                <td className="px-6 py-5 text-sm text-slate-500 dark:text-slate-400">{formatDisplayDate(job.dateApplied)}</td>
                <td className="max-w-xs px-6 py-5 text-sm text-slate-500 dark:text-slate-400">
                  <p className="max-w-xs truncate">{job.notes || "No notes"}</p>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      onClick={() => onEdit(job)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-rose-200 text-rose-500 transition hover:bg-rose-50 dark:border-rose-900/50 dark:text-rose-300 dark:hover:bg-rose-950/40"
                      onClick={() => onDelete(job)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobTable;
