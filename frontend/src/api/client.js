const API_BASE_URL = import.meta.env.VITE_API_URL || '';

const AUTH_PATHS = ['/api/auth/login', '/api/auth/signup'];

export function getToken() {
  return localStorage.getItem('authToken');
}

export function getStoredUser() {
  const raw = localStorage.getItem('authUser');
  return raw ? JSON.parse(raw) : null;
}

export function setAuth(token, user) {
  localStorage.setItem('authToken', token);
  localStorage.setItem('authUser', JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('authUser');
}

function notifySessionExpired() {
  window.dispatchEvent(new CustomEvent('auth:expired'));
}

export async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      'We could not reach the server. Please check your connection and try again in a moment.'
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && !AUTH_PATHS.includes(path)) {
      clearAuth();
      notifySessionExpired();
      throw new Error('Your session expired. Please sign in again.');
    }

    const fallback = response.status === 404
      ? 'This action is not available right now. Please try again later.'
      : `Request failed (${response.status})`;
    throw new Error(data.message || fallback);
  }

  return data;
}

export async function getMe() {
  return apiRequest('/api/auth/me');
}

export async function signup(payload) {
  return apiRequest('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function login(payload) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getMyApplication() {
  return apiRequest('/api/applications/me');
}

export async function getPrograms() {
  return apiRequest('/api/programs');
}

export async function submitApplication(programId) {
  return apiRequest('/api/applications', {
    method: 'POST',
    body: JSON.stringify({ programId }),
  });
}

export async function saveSecondProgram(programId) {
  return apiRequest('/api/applications/me/second', {
    method: 'PATCH',
    body: JSON.stringify({ programId }),
  });
}

export async function getInterviewDetails() {
  return apiRequest('/api/applications/me/interview');
}

export async function getPaymentDetails() {
  return apiRequest('/api/applications/me/payment');
}

export async function getAdminStats() {
  return apiRequest('/api/admin/stats');
}

export async function getAdminApplications() {
  return apiRequest('/api/admin/applications');
}

export async function scheduleInterview(id, payload) {
  return apiRequest(`/api/admin/applications/${id}/interview`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function updateApplicationStatus(id, status) {
  return apiRequest(`/api/admin/applications/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function confirmPayment(id) {
  return apiRequest(`/api/admin/applications/${id}/confirm-payment`, {
    method: 'POST',
  });
}

export async function sendConfirmationEmail(id) {
  return apiRequest(`/api/admin/applications/${id}/send-confirmation-email`, {
    method: 'POST',
  });
}
