import { useEffect, useMemo, useState } from 'react';
import { Stethoscope } from 'lucide-react';
import { getDoctors } from '../../api/doctors.api';
import ErrorAlert from '../../components/shared/ErrorAlert';
import { PageHeader } from '../../components/shared/PageHeader';

export function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getDoctors()
      .then((data) => { if (active) setDoctors(Array.isArray(data) ? data : []); })
      .catch((requestError) => { if (active) setError(requestError.message || 'Unable to load doctors.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredDoctors = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return doctors;
    return doctors.filter((doctor) => [doctor.fullName, doctor.specialization, doctor.contactPhone]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query)));
  }, [doctors, search]);

  return (
    <div className="space-y-6">
      <PageHeader title="Doctors" subtitle="Directory returned by the backend. Hospital-specific doctor assignments are not available." />
      {error && <ErrorAlert message={error} />}
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search doctors or specialties"
        aria-label="Search doctors"
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm sm:max-w-md"
      />
      {loading ? (
        <div className="flex justify-center rounded-xl border bg-white py-12"><div className="h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600" /></div>
      ) : filteredDoctors.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">No doctors found.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <article key={doctor.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <Stethoscope className="h-5 w-5 text-blue-600" />
                <h2 className="font-semibold text-slate-900">{doctor.fullName}</h2>
              </div>
              <p className="mt-3 text-sm text-slate-600">{doctor.specialization}</p>
              <p className="mt-2 text-sm text-slate-500">{doctor.contactPhone}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
