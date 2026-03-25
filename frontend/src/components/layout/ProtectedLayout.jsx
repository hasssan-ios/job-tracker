import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";

const ProtectedLayout = ({
  user,
  activeSection,
  onSectionChange,
  onNewJob,
  onLogout,
  statsFilter,
  onStatsFilterChange,
  children
}) => {
  return (
    <div className="min-h-screen px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:py-2">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={onSectionChange}
          onNewJob={onNewJob}
          onLogout={onLogout}
        />
        <main className="space-y-6">
          <Header
            user={user}
            statsFilter={statsFilter}
            onStatsFilterChange={onStatsFilterChange}
          />
          {children}
        </main>
      </div>
    </div>
  );
};

export default ProtectedLayout;
