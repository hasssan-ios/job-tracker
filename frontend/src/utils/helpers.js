export const formatDisplayDate = (value) => {
  if (!value) {
    return "N/A";
  }

  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
};

export const formatInputDate = (value) => {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getStatusBadgeClass = (status) => {
  const baseClass =
    "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]";

  const colorMap = {
    Applied: "bg-sky-100 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300",
    Interview: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
    Rejected: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
    Offer: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
  };

  return `${baseClass} ${colorMap[status] || "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"}`;
};

export const createJobPayload = (formData) => ({
  company: formData.company.trim(),
  role: formData.role.trim(),
  status: formData.status,
  dateApplied: formData.dateApplied,
  notes: formData.notes.trim()
});

export const getErrorMessage = (error) => {
  return error.response?.data?.message || "Something went wrong. Please try again.";
};
