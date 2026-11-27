import { useEffect, useMemo, useState } from 'react';
import { Pill } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthContext';
import { useTimelineSearch } from '../../../app/providers/TimelineSearchContext';
import { getPrescriptionsForPatient } from '../../../api/prescriptions.api';
import EmptyState from '../../../components/shared/EmptyState';
import ErrorAlert from '../../../components/shared/ErrorAlert';

const STATUS_FILTERS = ['ALL', 'ACTIVE', 'FULFILLED'];

export function PrescriptionsPage() {
  const { patientId } = useAuth();
  const { searchTerm } = useTimelineSearch();
  const [prescriptions, setPrescriptions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (!patientId) return () => { active = false; };
    getPrescriptionsForPatient(patientId)
      .then((data) => { if (active) setPrescriptions(Array.isArray(data) ? data : []); })
      .catch((requestError) => { if (active) setError(requestError.message || 'Unable to load prescriptions.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [patientId]);

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return prescriptions.filter((item) =>
      (statusFilter === 'ALL' || item.status === statusFilter)
      && (!query || `${item.medication} ${item.dosage}`.toLowerCase().includes(query)));
  }, [prescriptions, searchTerm, statusFilter]);

  if (!patientId) return <ErrorAlert message="Missing patient identity." />;

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Prescriptions</h2>
        <p className="mt-2 text-sm text-slate-600">Prescription details returned for your patient account.</p>
      </div>
      {error && <ErrorAlert message={error} />}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((status) => (
          <button key={status} type="button" onClick={() => setStatusFilter(status)} className={`rounded-full px-4 py-2 text-sm font-semibold ${statusFilter === status ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-white text-slate-700'}`}>
            {status === 'ALL' ? 'All' : status === 'FULFILLED' ? 'Fulfilled' : 'Active'}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="flex justify-center rounded-xl border bg-white py-12"><div className="h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Pill} title="No prescriptions found" description="No backend prescriptions match the current filters." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div><h3 className="font-semibold text-slate-900">{item.medication}</h3><p className="mt-1 text-sm text-slate-600">{item.dosage}</p></div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{item.status}</span>
              </div>
              <p className="mt-4 text-xs text-slate-500">Prescribed {item.prescribedAt ? new Date(item.prescribedAt).toLocaleDateString() : 'date unavailable'}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default PrescriptionsPage;
