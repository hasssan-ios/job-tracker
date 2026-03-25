import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { formatDisplayDate, getStatusBadgeClass } from "../../utils/helpers.js";

const JobCard = ({ job, onEdit, onDelete }) => {
  return (
    <article className="panel flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h4>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{job.company}</p>
        </div>
        <span className={getStatusBadgeClass(job.status)}>{job.status}</span>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <CalendarDays size={16} />
        <span>Applied {formatDisplayDate(job.dateApplied)}</span>
      </div>

      <p className="min-h-16 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {job.notes || "No notes added yet."}
      </p>

      <div className="mt-auto flex items-center gap-3">
        <button type="button" className="btn-secondary flex-1 gap-2" onClick={() => onEdit(job)}>
          <Pencil size={16} />
          Edit
        </button>
        <button
          type="button"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/50"
          onClick={() => onDelete(job)}
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </article>
  );
};

export default JobCard;
