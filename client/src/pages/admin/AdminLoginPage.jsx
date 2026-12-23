import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ModulePlaceholder from '../../components/common/ModulePlaceholder';

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 w-full max-w-5xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-amber-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Chahal Events
        </Link>
      </div>
      <ModulePlaceholder
        title="Admin Login"
        moduleGroup="Admin Authentication"
        routePath="/admin/login"
        badge="Protected Gateway"
        description="Administrator sign-in screen granting access to the Chahal Events control panel (JWT authentication to be connected in upcoming steps)."
        compact
      />
    </div>
  );
}
