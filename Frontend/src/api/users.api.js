import { apiClient } from './apiClient';

export function getUsersByRole(role) {
  return apiClient
    .get(`/auth/users/role/${encodeURIComponent(role)}`)
    .then((r) => r.data);
}

export function getUserStats() {
  return apiClient.get('/auth/users/stats').then((r) => r.data);
}
