import { apiClient } from './apiClient';

export function getHospitals(page = 0, size = 20) {
  return apiClient.get('/hospitals', { params: { page, size } }).then((response) => response.data);
}

export function createHospital(data) {
  return apiClient.post('/hospitals', data).then((r) => r.data);
}

export function deleteHospital(id) {
  return apiClient.delete(`/hospitals/${encodeURIComponent(id)}`).then((r) => r.data);
}

