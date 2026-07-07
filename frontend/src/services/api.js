// api.js
// Thin wrapper around the vanilla-JS backend's REST API.
// In dev, Vite proxies /api/* to http://localhost:4000 (see vite.config.js).

const BASE = import.meta.env.VITE_API_URL || '/api';
async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getProperties: (filters = {}) => {
    const params = new URLSearchParams(
      Object.entries(filters).filter(([, v]) => v !== '' && v !== undefined && v !== null)
    );
    const qs = params.toString();
    return request(`/properties${qs ? `?${qs}` : ''}`);
  },
  getProperty: (id) => request(`/properties/${id}`),
  createProperty: (payload) =>
    request('/properties', { method: 'POST', body: JSON.stringify(payload) }),
  sendInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getInquiries: () => request('/inquiries'),
  register: (payload) =>
    request('/users/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/users/login', { method: 'POST', body: JSON.stringify(payload) }),
  getAnalytics: () => request('/analytics'),
};
