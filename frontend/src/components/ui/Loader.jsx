const Loader = ({ fullScreen = false, label = "Loading..." }) => {
  const wrapperClasses = fullScreen
    ? "flex min-h-screen items-center justify-center"
    : "flex items-center justify-center py-10";

  return (
    <div className={wrapperClasses}>
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500 dark:border-slate-700 dark:border-t-brand-400" />
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  );
};

export default Loader;
