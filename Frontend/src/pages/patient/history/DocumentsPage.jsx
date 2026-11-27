import { useEffect, useMemo, useState } from 'react';
import { FileText } from 'lucide-react';
import { useAuth } from '../../../app/providers/AuthContext';
import { useTimelineSearch } from '../../../app/providers/TimelineSearchContext';
import { getDocuments } from '../../../api/documents.api';
import EmptyState from '../../../components/shared/EmptyState';
import ErrorAlert from '../../../components/shared/ErrorAlert';

export default function DocumentsPage() {
  const { patientId } = useAuth();
  const { searchTerm } = useTimelineSearch();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    if (!patientId) return () => { active = false; };
    getDocuments(patientId)
      .then((data) => { if (active) setDocuments(Array.isArray(data) ? data : []); })
      .catch((requestError) => { if (active) setError(requestError.message || 'Unable to load document records.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [patientId]);

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return documents.filter((item) => !query || `${item.title} ${item.summary} ${item.facility}`.toLowerCase().includes(query));
  }, [documents, searchTerm]);

  if (!patientId) return <ErrorAlert message="Missing patient identity." />;

  return (
    <section className="space-y-6">
      {error && <ErrorAlert message={error} />}
      <h2 className="text-2xl font-semibold text-slate-900">Document records</h2>
      {loading ? (
        <div className="flex justify-center rounded-xl border bg-white py-12"><div className="h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600" /></div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No document records found" description="The backend returned no matching document events." />
      ) : (
        <div className="grid gap-4">
          {filtered.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              {item.summary && <p className="mt-2 text-sm text-slate-600">{item.summary}</p>}
              <p className="mt-3 text-xs text-slate-500">{item.facility || 'Facility not provided'}{item.occurredAt ? ` · ${new Date(item.occurredAt).toLocaleDateString()}` : ''}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
