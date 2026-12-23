import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminDashboardPage() {
  return (
    <ModulePlaceholder
      title="Admin Dashboard"
      moduleGroup="Admin Panel"
      routePath="/admin/dashboard"
      compact
      description="Central overview with KPI cards, recent enquiries, featured portfolio snapshot, and platform health indicators."
    />
  );
}
