import api, { getPayload } from './client';

export async function getCategories() {
  const res = await api.get('/service/categories/');
  return getPayload(res) || [];
}

export async function getProviders(filters = {}) {
  const params = {};
  if (filters.category) params.category = filters.category;
  if (filters.area) params.area = filters.area;
  if (filters.search) params.search = filters.search;
  if (filters.mine) params.mine = '1';

  const res = await api.get('/service/providers/', { params });
  return getPayload(res) || [];
}

export async function getProvider(id) {
  const res = await api.get(`/service/providers/${id}/`);
  return getPayload(res);
}

export async function createProvider(payload) {
  const res = await api.post('/service/providers/', payload);
  return getPayload(res);
}

export async function updateProvider(id, payload) {
  const res = await api.put(`/service/providers/${id}/`, payload);
  return getPayload(res);
}

export async function deleteProvider(id) {
  const res = await api.delete(`/service/providers/${id}/`);
  return getPayload(res);
}
