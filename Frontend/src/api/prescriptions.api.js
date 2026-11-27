import { apiClient } from './apiClient';

export function getPrescriptionsForPatient(patientId) {
  return apiClient
    .get(`/prescriptions/patient/${encodeURIComponent(patientId)}`)
    .then((response) => response.data);
}

export function getPrescriptionsForDoctor(doctorId) {
  return apiClient
    .get(`/prescriptions/doctor/${encodeURIComponent(doctorId)}`)
    .then((response) => response.data);
}
