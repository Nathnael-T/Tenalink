import { PageHeader } from '../../components/shared/PageHeader';

export function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Hospital Admin"
        title="Hospital administration"
        subtitle="Hospital-scoped administration is not available in the current backend."
      />
      <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">
        Current administration endpoints are restricted to super administrators. The backend does not yet provide hospital-scoped access for managing users, records, or settings.
      </section>
    </div>
  );
}
