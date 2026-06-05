import api from './config';
import { MOCK_USER, MOCK_TOKEN, seedAll } from './mockData';

function isNetworkError(err) {
  return !err.response || err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED';
}

export const login = async ({ email, password }) => {
  try {
    const response = await api.post('/api/Auth/login', { email, password });
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      seedAll();
      if (email === 'patient.ready.184313@test.com' && password === 'Test@1234') {
        return {
          accessToken: MOCK_TOKEN,
          refreshToken: MOCK_TOKEN,
          expiresIn: 3600,
          user: MOCK_USER,
          emailVerificationToken: null,
        };
      }
      throw new Error('Invalid email or password (backend offline — use test credentials)');
    }
    throw err;
  }
};

export const register = async (data) => {
  try {
    const response = await api.post('/api/Auth/register', data);
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      seedAll();
      const newUser = {
        id: crypto.randomUUID?.() || 'mock-' + Date.now(),
        email: data.email,
        fullName: `${data.firstName} ${data.lastName}`,
        roles: [data.role || 'Patient'],
        doctorId: data.doctorId || null,
        patientId: String(Math.floor(Math.random() * 1000)),
      };
      return {
        accessToken: MOCK_TOKEN,
        refreshToken: MOCK_TOKEN,
        expiresIn: 3600,
        user: newUser,
        emailVerificationToken: null,
      };
    }
    throw err;
  }
};

export const forgotPassword = async ({ email }) => {
  try {
    const response = await api.post('/api/Auth/forgot-password', { email });
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      return { message: 'Password reset email sent (mock)' };
    }
    throw err;
  }
};

export const resetPassword = async ({ token, newPassword }) => {
  try {
    const response = await api.post('/api/Auth/reset-password', { token, newPassword });
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      return { message: 'Password reset successful (mock)' };
    }
    throw err;
  }
};

export const verifyEmail = async (token) => {
  try {
    const response = await api.get('/api/Auth/verify-email', { params: { token } });
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      return { message: 'Email verified (mock)' };
    }
    throw err;
  }
};

export const logout = async () => {
  try {
    const response = await api.post('/api/Auth/logout');
    return response.data;
  } catch {
    return { message: 'Logged out (mock)' };
  }
};

export const getMe = async () => {
  try {
    const response = await api.get('/api/Auth/me');
    return response.data;
  } catch (err) {
    if (isNetworkError(err) || err.response?.status === 404) {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : MOCK_USER;
    }
    throw err;
  }
};
