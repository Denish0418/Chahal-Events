import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminEnquiriesPage() {
  return (
    <ModulePlaceholder
      title="Admin Enquiries"
      moduleGroup="Admin Panel"
      routePath="/admin/enquiries"
      compact
      description="Manage incoming event enquiries, update statuses (new, in-review, contacted, closed), and inspect client details."
    />
  );
}
