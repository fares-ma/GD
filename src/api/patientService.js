import api from './config';
import { MOCK_USER, MOCK_DOCTORS, generateMockAppointments, seedAll } from './mockData';

function isOffline(err) {
  return !err.response || err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED' || err.response?.status === 404;
}

function getLocalAppointments() {
  try {
    const raw = localStorage.getItem('hms.appointments');
    return raw ? JSON.parse(raw) : generateMockAppointments('69');
  } catch {
    return generateMockAppointments('69');
  }
}

export const getMyProfile = async () => {
  try {
    const response = await api.get('/api/Auth/me');
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : MOCK_USER;
    }
    throw err;
  }
};

export const getMyAppointments = async () => {
  try {
    const me = await getMyProfile();
    if (!me?.patientId) return [];
    const response = await api.get(`/api/Appointments/patient/${me.patientId}`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      return getLocalAppointments();
    }
    throw err;
  }
};

export const getMyUpcomingAppointments = async () => {
  const all = await getMyAppointments();
  const now = new Date();
  return all
    .filter((a) => {
      const d = new Date(a.date || a.appointmentDate);
      const s = (a.status || '').toLowerCase();
      return d >= now && !s.includes('cancel');
    })
    .sort((a, b) => new Date(a.date || a.appointmentDate) - new Date(b.date || b.appointmentDate));
};

export const getMyNextAppointment = async () => {
  const upcoming = await getMyUpcomingAppointments();
  return upcoming[0] || null;
};

export const updateMyProfile = async (data) => {
  try {
    const response = await api.put('/api/patients/69', data);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      return { ...data, _mock: true };
    }
    throw err;
  }
};
