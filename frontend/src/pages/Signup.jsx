import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth.js";
import useTheme from "../hooks/useTheme.js";

const Signup = () => {
  const navigate = useNavigate();
  const { isAuthenticated, signup } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await signup(formData);
      toast.success("Account created successfully");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-500">Get Started</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Create your tracker account</h2>
            </div>
            <button type="button" className="btn-secondary" onClick={toggleTheme}>
              {isDark ? "Light" : "Dark"}
            </button>
          </div>

          <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="Jane Doe"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="jane@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="input"
                placeholder="Minimum 6 characters"
                minLength={6}
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand-500 hover:text-brand-600">
              Login
            </Link>
          </p>
        </section>

        <section className="hidden bg-gradient-to-br from-brand-500 via-brand-700 to-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-100">Plan Better</p>
            <h1 className="mt-6 max-w-md text-5xl font-bold leading-tight">
              Build a strong job search system instead of juggling spreadsheets.
            </h1>
          </div>
          <div className="grid gap-4">
            <div className="rounded-[1.75rem] bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-semibold">Smart visibility</p>
              <p className="mt-2 text-sm leading-6 text-brand-100">
                Spot which opportunities are moving, stalled, or worth following up on.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-semibold">Clean workflow</p>
              <p className="mt-2 text-sm leading-6 text-brand-100">
                Keep notes, dates, and status updates in one responsive dashboard.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Signup;
