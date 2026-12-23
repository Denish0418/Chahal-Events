import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminContentPage() {
  return (
    <ModulePlaceholder
      title="Admin Content"
      moduleGroup="Admin Panel"
      routePath="/admin/content"
      compact
      description="Edit dynamic ContentPage records including About, FAQs, Privacy Policy, and Terms & Conditions."
    />
  );
}
