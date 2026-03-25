import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios.js";
import ProtectedLayout from "../components/layout/ProtectedLayout.jsx";
import JobCard from "../components/jobs/JobCard.jsx";
import JobFilters from "../components/jobs/JobFilters.jsx";
import JobFormModal from "../components/jobs/JobFormModal.jsx";
import DashboardCharts from "../components/jobs/DashboardCharts.jsx";
import JobStats from "../components/jobs/JobStats.jsx";
import JobTable from "../components/jobs/JobTable.jsx";
import TimelineView from "../components/jobs/TimelineView.jsx";
import ConfirmModal from "../components/ui/ConfirmModal.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Loader from "../components/ui/Loader.jsx";
import useAuth from "../hooks/useAuth.js";
import { createJobPayload, getErrorMessage } from "../utils/helpers.js";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ Applied: 0, Interview: 0, Rejected: 0, Offer: 0, total: 0 });
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [statsFilter, setStatsFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("overview");
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobToDelete, setJobToDelete] = useState(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError("");

    try {
      const [jobsResponse, statsResponse, timelineResponse] = await Promise.all([
        api.get("/jobs?limit=500"),
        api.get("/jobs/stats/summary"),
        api.get("/jobs/timeline/history")
      ]);

      setJobs(jobsResponse.data.jobs);
      setStats(statsResponse.data.stats);
      setTimeline(timelineResponse.data.timeline);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const openCreateModal = () => {
    setSelectedJob(null);
    setIsJobModalOpen(true);
  };

  const openEditModal = (job) => {
    setSelectedJob(job);
    setIsJobModalOpen(true);
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    setIsJobModalOpen(false);
  };

  const handleJobSubmit = async (formData) => {
    setSubmitting(true);

    try {
      const payload = createJobPayload(formData);

      if (selectedJob?._id) {
        await api.put(`/jobs/${selectedJob._id}`, payload);
        toast.success("Job application updated");
      } else {
        await api.post("/jobs", payload);
        toast.success("Job application created");
      }

      closeJobModal();
      await fetchDashboardData();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!jobToDelete?._id) {
      return;
    }

    setDeleteLoading(true);

    try {
      await api.delete(`/jobs/${jobToDelete._id}`);
      toast.success("Job application deleted");
      setJobToDelete(null);
      await fetchDashboardData();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setDeleteLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  const filteredTimeline = useMemo(() => {
    const lowered = search.toLowerCase();

    return timeline.filter((item) => {
      const matchesSearch = search
        ? item.title.toLowerCase().includes(lowered) || item.status.toLowerCase().includes(lowered)
        : true;
      const matchesStatus = statusFilter === "All" ? true : item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, timeline]);

  const filteredJobs = useMemo(() => {
    const lowered = search.toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch = search
        ? job.company.toLowerCase().includes(lowered) ||
          job.role.toLowerCase().includes(lowered) ||
          job.notes.toLowerCase().includes(lowered)
        : true;
      const matchesStatus = statusFilter === "All" ? true : job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, statusFilter]);

  const hasJobs = jobs.length > 0;
  const hasFilteredJobs = filteredJobs.length > 0;
  const highlightedJob = jobs[0];

  return (
    <ProtectedLayout
      user={user}
      activeSection={activeSection}
      onSectionChange={setActiveSection}
      onNewJob={openCreateModal}
      onLogout={logout}
      statsFilter={statsFilter}
      onStatsFilterChange={setStatsFilter}
    >
      {loading ? (
        <Loader label="Loading your dashboard" />
      ) : error ? (
        <EmptyState
          title="Unable to load your data"
          description={error}
          action={
            <button type="button" className="btn-primary" onClick={fetchDashboardData}>
              Retry
            </button>
          }
        />
      ) : (
        <>
          {activeSection === "overview" ? (
            <section className="panel relative overflow-hidden p-6 lg:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(20,184,166,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_22%)]" />
              <div className="relative grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-500">Overview</p>
                  <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    Manage your job search like a modern pipeline, not a messy spreadsheet.
                  </h1>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                    Track momentum, see conversion signals, and keep every application organized in one clean workspace.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] border border-white/60 bg-white/75 p-5 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/55">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Total applications</p>
                    <p className="mt-3 text-4xl font-bold text-slate-900 dark:text-white">{stats.total || 0}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your full pipeline across all stages.</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/60 bg-slate-950 p-5 text-white shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">Latest activity</p>
                    <p className="mt-3 text-xl font-bold">{highlightedJob ? highlightedJob.role : "No jobs yet"}</p>
                    <p className="mt-2 text-sm text-slate-300">
                      {highlightedJob ? `${highlightedJob.company} • ${highlightedJob.status}` : "Add your first application to get started."}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {(activeSection === "overview" || activeSection === "jobs") && (
            <JobStats stats={stats} filter={statsFilter} />
          )}

          {activeSection === "overview" && hasJobs ? <DashboardCharts stats={stats} jobs={jobs} /> : null}

          {(activeSection === "overview" || activeSection === "jobs") && (
            <JobFilters
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              search={search}
              onSearchChange={setSearch}
              clearFilters={clearFilters}
            />
          )}

          {(activeSection === "overview" || activeSection === "jobs") && !hasJobs ? (
            <EmptyState
              title="Start tracking applications"
              description="Add your first job application to unlock pipeline stats, timeline history, and search filters."
              action={
                <button type="button" className="btn-primary" onClick={openCreateModal}>
                  Add Your First Job
                </button>
              }
            />
          ) : null}

          {(activeSection === "overview" || activeSection === "jobs") && hasJobs && !hasFilteredJobs ? (
            <EmptyState
              title="No applications match your filters"
              description="Try a different search term or clear the current status filter."
              action={
                <button type="button" className="btn-secondary" onClick={clearFilters}>
                  Clear Filters
                </button>
              }
            />
          ) : null}

          {(activeSection === "overview" || activeSection === "jobs") && hasFilteredJobs ? (
            <>
              <JobTable jobs={filteredJobs} onEdit={openEditModal} onDelete={setJobToDelete} />
              <div className="grid gap-4 lg:hidden">
                {filteredJobs.map((job) => (
                  <JobCard key={job._id} job={job} onEdit={openEditModal} onDelete={setJobToDelete} />
                ))}
              </div>
            </>
          ) : null}

          {(activeSection === "overview" || activeSection === "timeline") &&
          (filteredTimeline.length > 0 ? (
            <TimelineView items={filteredTimeline} />
          ) : (
            <EmptyState
              title="No timeline events match your filters"
              description="Try broadening your search or adding more applications to see the timeline fill up."
            />
          ))}
        </>
      )}

      <JobFormModal
        isOpen={isJobModalOpen}
        initialData={selectedJob}
        onClose={closeJobModal}
        onSubmit={handleJobSubmit}
        loading={submitting}
      />

      <ConfirmModal
        isOpen={Boolean(jobToDelete)}
        title="Delete this application?"
        message={`This will permanently remove ${jobToDelete?.role || "this role"} at ${
          jobToDelete?.company || "this company"
        }.`}
        confirmText="Delete"
        cancelText="Keep"
        onConfirm={handleDelete}
        onCancel={() => setJobToDelete(null)}
        loading={deleteLoading}
      />
    </ProtectedLayout>
  );
};

export default Dashboard;
