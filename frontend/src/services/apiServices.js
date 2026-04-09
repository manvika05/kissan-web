import { getLocalAuth, setLocalAuth, clearLocalAuth, isTokenExpired, getAccessToken, getRefreshToken } from '../utils/authStorage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const parseJSON = async (response) => {
  const text = await response.text();
  try { return text ? JSON.parse(text) : {}; } catch (error) { return text; }
};

const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error('No refresh token available');

  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  const data = await parseJSON(response);
  if (!response.ok) {
    clearLocalAuth();
    throw new Error(data.message || 'Token refresh failed');
  }

  const auth = getLocalAuth();
  setLocalAuth({ ...auth, accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.accessToken;
};

const withAuthHeaders = async () => {
  let token = getAccessToken();
  if (token && isTokenExpired(token)) {
    token = await refreshAccessToken();
  }
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
};

const request = async (path, options = {}) => {
  const resolvedHeaders = options.headers ? await options.headers : (options.method !== 'GET' ? await withAuthHeaders() : {});

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: resolvedHeaders,
  });
  const data = await parseJSON(response);

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      clearLocalAuth();
    }
    const err = new Error(data.message || 'API request failed');
    err.status = response.status;
    err.body = data;
    throw err;
  }

  return data;
};

export const authService = {
  login: async (role, credentials) => {
    const payload = { ...credentials, role };
    const data = await request('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setLocalAuth({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user });
    return data;
  },
  register: async (role, userData) => {
    const payload = { ...userData, role };
    const data = await request('/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    setLocalAuth({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user });
    return data;
  },
  logout: async () => {
    clearLocalAuth();
    return true;
  },
  getCurrentUser: async () => request('/auth/me', { method: 'GET', headers: await withAuthHeaders() }),
};

export const adminService = {
  getUsers: () => request('/admin/users', { headers: withAuthHeaders() }),
  getAllCrops: () => request('/admin/crops', { headers: withAuthHeaders() }),
  getAllOrders: () => request('/admin/orders', { headers: withAuthHeaders() }),
  updateUserRole: (userId, role) => request(`/admin/users/${userId}/role`, {
    method: 'PUT',
    headers: withAuthHeaders(),
    body: JSON.stringify({ role }),
  }),
  removeUser: (userId) => request(`/admin/users/${userId}`, { method: 'DELETE', headers: withAuthHeaders() }),
};

export const farmerService = {
  addCrop: (crop) => request('/farmer/crops', { method: 'POST', headers: withAuthHeaders(), body: JSON.stringify(crop) }),
  updateCrop: (cropId, crop) => request(`/farmer/crops/${cropId}`, { method: 'PUT', headers: withAuthHeaders(), body: JSON.stringify(crop) }),
  deleteCrop: (cropId) => request(`/farmer/crops/${cropId}`, { method: 'DELETE', headers: withAuthHeaders() }),
  getMyCrops: () => request('/farmer/crops', { headers: withAuthHeaders() }),
  getFarmerOrders: () => request('/farmer/orders', { headers: withAuthHeaders() }),
};

export const buyerService = {
  getAvailableCrops: () => request('/buyer/crops', { headers: withAuthHeaders() }),
  placeOrder: (order) => request('/buyer/orders', { method: 'POST', headers: withAuthHeaders(), body: JSON.stringify(order) }),
  getMyOrders: () => request('/buyer/orders', { headers: withAuthHeaders() }),
  checkout: (checkoutData) => request('/buyer/checkout', { method: 'POST', headers: withAuthHeaders(), body: JSON.stringify(checkoutData) }),
};

export const generalService = {
  getCrops: () => request('/crops'),
  getCropById: (cropId) => request(`/crops/${cropId}`),
  calculateDelivery: (body) => request('/delivery/calculate', { method: 'POST', body: JSON.stringify(body) }),
};

export const routeAccess = {
  admin: ['/admin', '/admin/users', '/admin/crops', '/admin/orders'],
  farmer: ['/farmer', '/farmer/crops', '/farmer/orders'],
  buyer: ['/marketplace', '/checkout', '/orders', '/delivery'],
};

export const hasRouteAccess = (role, path) => {
  if (!role || role === 'guest') return false;
  const allowed = routeAccess[role] || [];
  return allowed.some((route) => path.startsWith(route));
};
