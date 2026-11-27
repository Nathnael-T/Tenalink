import { PatientTimelineExperience } from '../../components/timeline/PatientTimelineExperience';
import { useAuth } from '../../app/providers/AuthContext';

export function PatientTimelinePage() {
  const { patientId } = useAuth();

  return (
    <PatientTimelineExperience view="patient" patientId={patientId} />
  );
}
