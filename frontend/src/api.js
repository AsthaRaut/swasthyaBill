// All calls to the backend live here. Vite forwards /api to http://localhost:5000.
const TOKEN_KEY = 'swasthyabill_token';

export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (token) => {
  try { localStorage.setItem(TOKEN_KEY, token); } catch { /* ignore */ }
};
export const clearToken = () => {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
};

async function request(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let payload;
  if (form) {
    payload = form; // the browser sets the multipart header itself
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(`/api${path}`, { method, headers, body: payload });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // An expired or invalid token on a protected call logs the person out.
    if (res.status === 401 && token && !path.startsWith('/auth/login')) {
      window.dispatchEvent(new Event('auth-expired'));
    }
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  me: () => request('/auth/me'),

  analyze: (file) => {
    const form = new FormData();
    form.append('bill', file);
    return request('/bills/analyze', { method: 'POST', form });
  },
  sample: (key) => request(`/bills/sample/${key}`, { method: 'POST' }),
  listBills: () => request('/bills'),
  getBill: (id) => request(`/bills/${id}`),
  deleteBill: (id) => request(`/bills/${id}`, { method: 'DELETE' }),
};
