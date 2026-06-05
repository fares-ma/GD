import api from './config';
import { generateMockAppointments, seedAll } from './mockData';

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

function saveLocalAppointments(appts) {
  localStorage.setItem('hms.appointments', JSON.stringify(appts));
}

export const getAppointments = async (params = {}) => {
  try {
    const response = await api.get('/api/Appointments', { params });
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      seedAll();
      return getLocalAppointments();
    }
    throw err;
  }
};

export const createAppointment = async (data) => {
  try {
    const response = await api.post('/api/Appointments', data);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      seedAll();
      const appts = getLocalAppointments();
      const newAppt = {
        id: Date.now(),
        patientId: data.patientId,
        doctorId: data.doctorId,
        date: data.date,
        status: 'Pending',
        reasonForVisit: data.reasonForVisit,
        notes: data.notes || '',
      };
      appts.push(newAppt);
      saveLocalAppointments(appts);
      return newAppt;
    }
    throw err;
  }
};

export const getAppointmentById = async (id) => {
  try {
    const response = await api.get(`/api/Appointments/${id}`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const appts = getLocalAppointments();
      return appts.find((a) => a.id === Number(id)) || null;
    }
    throw err;
  }
};

export const getPatientAppointments = async (patientId) => {
  try {
    const response = await api.get(`/api/Appointments/patient/${patientId}`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const appts = getLocalAppointments();
      return appts.filter((a) => String(a.patientId) === String(patientId));
    }
    throw err;
  }
};

export const getDoctorAppointments = async (doctorId) => {
  try {
    const response = await api.get(`/api/Appointments/doctor/${doctorId}`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const appts = getLocalAppointments();
      return appts.filter((a) => a.doctorId === Number(doctorId));
    }
    throw err;
  }
};

export const getAvailableSlots = async (doctorId, date) => {
  try {
    const response = await api.get('/api/Appointments/available-slots', {
      params: { doctorId, date },
    });
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      return [
        { startTime: '09:00', endTime: '09:30' },
        { startTime: '09:30', endTime: '10:00' },
        { startTime: '10:00', endTime: '10:30' },
        { startTime: '11:00', endTime: '11:30' },
        { startTime: '14:00', endTime: '14:30' },
        { startTime: '14:30', endTime: '15:00' },
        { startTime: '15:00', endTime: '15:30' },
        { startTime: '16:00', endTime: '16:30' },
      ];
    }
    throw err;
  }
};

export const cancelAppointment = async (id, reason = '') => {
  try {
    const response = await api.put(`/api/Appointments/${id}/cancel`, { cancellationReason: reason });
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const appts = getLocalAppointments();
      const appt = appts.find((a) => a.id === Number(id));
      if (appt) {
        appt.status = 'Cancelled';
        saveLocalAppointments(appts);
      }
      return { message: 'Cancelled (mock)' };
    }
    throw err;
  }
};

export const confirmAppointment = async (id) => {
  try {
    const response = await api.put(`/api/Appointments/${id}/confirm`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      const appts = getLocalAppointments();
      const appt = appts.find((a) => a.id === Number(id));
      if (appt) {
        appt.status = 'Confirmed';
        saveLocalAppointments(appts);
      }
      return { message: 'Confirmed (mock)' };
    }
    throw err;
  }
};
