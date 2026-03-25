import { Activity, TrendingUp } from "lucide-react";

const STATUS_CONFIG = {
  Applied: {
    color: "bg-sky-500",
    text: "text-sky-600 dark:text-sky-300",
    soft: "bg-sky-100 dark:bg-sky-950/40"
  },
  Interview: {
    color: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-300",
    soft: "bg-amber-100 dark:bg-amber-950/40"
  },
  Rejected: {
    color: "bg-rose-500",
    text: "text-rose-600 dark:text-rose-300",
    soft: "bg-rose-100 dark:bg-rose-950/40"
  },
  Offer: {
    color: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-300",
    soft: "bg-emerald-100 dark:bg-emerald-950/40"
  }
};

const DashboardCharts = ({ stats, jobs }) => {
  const total = Math.max(stats.total || 0, 1);

  const distribution = Object.entries(STATUS_CONFIG).map(([status, config]) => ({
    status,
    count: stats?.[status] || 0,
    percent: Math.round(((stats?.[status] || 0) / total) * 100),
    ...config
  }));

  const recentMonths = [...Array(6)].map((_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - index));
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const label = date.toLocaleDateString("en-US", { month: "short" });

    return { key, label, count: 0 };
  });

  jobs.forEach((job) => {
    const date = new Date(job.dateApplied);
    const key = `${date.getFullYear()}-${date.getMonth()}`;
    const month = recentMonths.find((item) => item.key === key);

    if (month) {
      month.count += 1;
    }
  });

  const maxMonthly = Math.max(...recentMonths.map((item) => item.count), 1);
  const offerRate = stats.total ? Math.round(((stats.Offer || 0) / stats.total) * 100) : 0;
  const interviewRate = stats.total ? Math.round(((stats.Interview || 0) / stats.total) * 100) : 0;

  return (
    <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <article className="panel overflow-hidden p-6">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Pipeline Analytics</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Applications over time</h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              A six-month view of how your application activity is trending.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-3 text-brand-500 dark:border-slate-700 dark:bg-slate-900/80">
            <TrendingUp size={22} />
          </div>
        </div>

        <div className="flex h-64 items-end gap-3 rounded-[2rem] bg-slate-50/90 p-5 dark:bg-slate-950/60">
          {recentMonths.map((month) => {
            const height = `${Math.max((month.count / maxMonthly) * 100, month.count ? 20 : 8)}%`;

            return (
              <div key={month.key} className="flex flex-1 flex-col items-center gap-3">
                <div className="flex h-full w-full items-end">
                  <div className="chart-bar w-full rounded-t-[1.25rem] bg-gradient-to-t from-brand-600 via-brand-500 to-cyan-300" style={{ height }} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{month.count}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{month.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </article>

      <div className="grid gap-6">
        <article className="panel p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Status Mix</p>
              <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">Current distribution</h3>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-3 text-brand-500 dark:border-slate-700 dark:bg-slate-900/80">
              <Activity size={20} />
            </div>
          </div>

          <div className="mb-6 flex items-center justify-center">
            <div
              className="relative flex h-48 w-48 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(
                  #0ea5e9 0% ${distribution[0].percent}%,
                  #f59e0b ${distribution[0].percent}% ${distribution[0].percent + distribution[1].percent}%,
                  #f43f5e ${distribution[0].percent + distribution[1].percent}% ${distribution[0].percent + distribution[1].percent + distribution[2].percent}%,
                  #10b981 ${distribution[0].percent + distribution[1].percent + distribution[2].percent}% 100%
                )`
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{stats.total || 0}</span>
                <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Total</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {distribution.map((item) => (
              <div key={item.status} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 dark:bg-slate-950/50">
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${item.color}`} />
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{item.status}</span>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${item.text}`}>{item.count}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.percent}%</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Conversion Snapshot</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
              <p className="text-sm text-slate-500 dark:text-slate-400">Interview rate</p>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{interviewRate}%</p>
              <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-2 rounded-full bg-amber-500" style={{ width: `${interviewRate}%` }} />
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/50">
              <p className="text-sm text-slate-500 dark:text-slate-400">Offer rate</p>
              <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{offerRate}%</p>
              <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${offerRate}%` }} />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default DashboardCharts;
