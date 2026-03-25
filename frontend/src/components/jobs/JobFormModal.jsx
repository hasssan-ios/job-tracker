import { useEffect, useState } from "react";
import { JOB_STATUS_OPTIONS } from "../../utils/constants.js";
import { formatInputDate } from "../../utils/helpers.js";

const initialFormState = {
  company: "",
  role: "",
  status: "Applied",
  dateApplied: "",
  notes: ""
};

const JobFormModal = ({ isOpen, initialData, onClose, onSubmit, loading }) => {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || "",
        role: initialData.role || "",
        status: initialData.status || "Applied",
        dateApplied: formatInputDate(initialData.dateApplied),
        notes: initialData.notes || ""
      });
      return;
    }

    setFormData({
      ...initialFormState,
      dateApplied: formatInputDate(new Date())
    });
  }, [initialData, isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
      <div className="panel max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-brand-500">
              {initialData ? "Update application" : "Create application"}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {initialData ? "Edit job application" : "Add a new job application"}
            </h3>
          </div>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="mt-6 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="company" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Company
            </label>
            <input id="company" name="company" value={formData.company} onChange={handleChange} className="input" placeholder="Acme Inc." required />
          </div>

          <div>
            <label htmlFor="role" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Role
            </label>
            <input id="role" name="role" value={formData.role} onChange={handleChange} className="input" placeholder="Frontend Engineer" required />
          </div>

          <div>
            <label htmlFor="status" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Status
            </label>
            <select id="status" name="status" value={formData.status} onChange={handleChange} className="input">
              {JOB_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dateApplied" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Date Applied
            </label>
            <input id="dateApplied" name="dateApplied" type="date" value={formData.dateApplied} onChange={handleChange} className="input" required />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="notes" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="5"
              className="input resize-none"
              placeholder="Referral details, interview prep notes, recruiter updates..."
            />
          </div>

          <div className="md:col-span-2 flex items-center justify-end gap-3">
            <button type="button" className="btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Saving..." : initialData ? "Save Changes" : "Create Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobFormModal;
