import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminAuditLogsPage() {
  return (
    <ModulePlaceholder
      title="Admin Audit Logs"
      moduleGroup="Admin Panel"
      routePath="/admin/audit-logs"
      compact
      description="Chronological security and operations log powered by AuditLog recording actions, modules, actors, and timestamps."
    />
  );
}
