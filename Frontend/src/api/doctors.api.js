import { apiClient } from './apiClient';

export function getDoctors() {
  return apiClient.get('/doctors').then((response) => response.data);
}
