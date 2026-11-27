import { apiClient } from './apiClient';

export function getAuditLogs(page = 0, size = 20) {
  return apiClient.get('/audit-logs', { params: { page, size } }).then((response) => response.data);
}
