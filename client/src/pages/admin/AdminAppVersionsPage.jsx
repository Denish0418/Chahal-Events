import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminAppVersionsPage() {
  return (
    <ModulePlaceholder
      title="Admin App Versions"
      moduleGroup="Admin Panel"
      routePath="/admin/app-versions"
      compact
      description="Release tracking and version configuration linked to SiteSetting.appVersion for platform maintenance logs."
    />
  );
}
