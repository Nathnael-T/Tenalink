import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { getHospitals } from '../../api/hospitals.api';
import ErrorAlert from '../../components/shared/ErrorAlert';
import { PageHeader } from '../../components/shared/PageHeader';

export function HospitalsPage() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getHospitals()
      .then((response) => { if (active) setHospitals(response.content || []); })
      .catch((requestError) => { if (active) setError(requestError.message || 'Unable to load hospitals.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader title="Hospitals" subtitle="Hospital directory returned by the backend." secondaryAction={{ label: 'Back to Dashboard', to: '/patient/dashboard' }} />
      {error && <ErrorAlert message={error} />}
      {loading ? (
        <div className="flex justify-center rounded-xl border bg-white py-12"><div className="h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600" /></div>
      ) : hospitals.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">No hospitals found.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {hospitals.map((hospital) => (
            <article key={hospital.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3 text-slate-900"><Building2 className="h-5 w-5 text-blue-600" /><h2 className="text-lg font-semibold">{hospital.name}</h2></div>
              {hospital.specialty && <p className="mt-3 text-sm text-slate-600">{hospital.specialty}</p>}
              {hospital.address && <p className="mt-2 text-sm text-slate-600">{hospital.address}</p>}
              {hospital.contact && <p className="mt-2 text-sm text-slate-500">{hospital.contact}</p>}
            </article>
          ))}
        </div>
      )}
      <Link to="/patient/doctors" className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Browse the doctor directory</Link>
    </div>
  );
}

export default HospitalsPage;
