import { BriefcaseBusiness } from "lucide-react";
import { formatDisplayDate, getStatusBadgeClass } from "../../utils/helpers.js";

const TimelineView = ({ items }) => {
  return (
    <section className="panel p-5">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Application Timeline</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            A chronological view of every application in your pipeline.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={item.id} className="relative flex gap-4">
            <div className="relative flex flex-col items-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                <BriefcaseBusiness size={18} />
              </div>
              {index < items.length - 1 ? (
                <div className="mt-3 h-full w-px bg-gradient-to-b from-brand-300 to-transparent dark:from-brand-700" />
              ) : null}
            </div>

            <div className="panel-muted flex-1 p-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Applied on {formatDisplayDate(item.dateApplied)}
                  </p>
                </div>
                <span className={getStatusBadgeClass(item.status)}>{item.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TimelineView;
