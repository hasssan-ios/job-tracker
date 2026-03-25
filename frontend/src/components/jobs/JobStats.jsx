import { BriefcaseBusiness, CircleCheckBig, CircleDashed, CircleX } from "lucide-react";

const statCards = [
  { key: "Applied", label: "Applied", icon: BriefcaseBusiness, accent: "from-sky-500 to-cyan-400" },
  { key: "Interview", label: "Interview", icon: CircleDashed, accent: "from-amber-500 to-orange-400" },
  { key: "Rejected", label: "Rejected", icon: CircleX, accent: "from-rose-500 to-pink-400" },
  { key: "Offer", label: "Offer", icon: CircleCheckBig, accent: "from-emerald-500 to-green-400" }
];

const JobStats = ({ stats, filter = "All" }) => {
  const visibleCards = filter === "All" ? statCards : statCards.filter((card) => card.key === filter);

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {visibleCards.map(({ key, label, icon: Icon, accent }) => (
        <article
          key={key}
          className="panel relative overflow-hidden p-5 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:content-[''] before:from-white/0 before:via-white/40 before:to-white/0"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_24%)]" />
          <div className="relative">
            <div className={`mb-5 inline-flex rounded-3xl bg-gradient-to-br ${accent} p-3 text-white shadow-soft`}>
              <Icon size={20} />
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stats?.[key] || 0}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-400">Live total</p>
              </div>
              <div className="rounded-2xl bg-slate-50 px-3 py-2 text-right dark:bg-slate-950/60">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {stats?.total ? Math.round(((stats?.[key] || 0) / stats.total) * 100) : 0}% mix
                </span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
};

export default JobStats;
