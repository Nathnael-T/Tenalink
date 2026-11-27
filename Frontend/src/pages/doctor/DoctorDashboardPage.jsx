import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/shared/PageHeader';

export function DoctorDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Doctor Workspace"
        title="Doctor dashboard"
        subtitle="Review prescriptions currently associated with your account."
      />
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
        Provider access to patient records and clinical record creation are disabled until the backend has a verified patient relationship and authorization model.
      </section>
      <Link
        to="/doctor/prescriptions"
        className="inline-flex rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700"
      >
        View my prescriptions
      </Link>
    </div>
  );
}
