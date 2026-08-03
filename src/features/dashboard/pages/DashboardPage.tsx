import { DashboardShell } from '../components/DashboardShell';
import { useDashboardState } from '../hooks/useDashboardState';

export function DashboardPage() {
  const { activeRole, layout, isRefreshingAll, refreshAllWidgets } = useDashboardState();

  return (
    <div className="py-2 space-y-6">
      <DashboardShell
        activeRole={activeRole}
        layout={layout}
        isRefreshingAll={isRefreshingAll}
        onRefreshAll={refreshAllWidgets}
      />
    </div>
  );
}

export default DashboardPage;
