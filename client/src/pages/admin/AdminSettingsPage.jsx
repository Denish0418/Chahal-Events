import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminSettingsPage() {
  return (
    <ModulePlaceholder
      title="Admin Settings"
      moduleGroup="Admin Panel"
      routePath="/admin/settings"
      compact
      description="Global SiteSetting management for site name, contact email/phone, address, and cookie consent defaults."
    />
  );
}
