import api from './config';
import { MOCK_DOCTORS, seedAll } from './mockData';

function isOffline(err) {
  return !err.response || err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED' || err.response?.status === 404;
}

function getLocalDoctors() {
  try {
    const raw = localStorage.getItem('hms.doctors');
    return raw ? JSON.parse(raw) : MOCK_DOCTORS;
  } catch {
    return MOCK_DOCTORS;
  }
}

function paginateLocal(list, { pageIndex = 1, pageSize = 10, specialization = '', name = '' } = {}) {
  let filtered = [...list];
  if (specialization) {
    const spec = specialization.toLowerCase();
    filtered = filtered.filter((d) => (d.specialization || '').toLowerCase().includes(spec));
  }
  if (name) {
    const n = name.toLowerCase();
    filtered = filtered.filter((d) => (d.fullName || '').toLowerCase().includes(n));
  }
  const totalCount = filtered.length;
  const start = (pageIndex - 1) * pageSize;
  const data = filtered.slice(start, start + pageSize);
  return { pageIndex, pageSize, totalCount, data };
}

export const getDoctors = async ({ pageIndex = 1, pageSize = 10, specialization = '', name = '' } = {}) => {
  try {
    const params = { pageIndex, pageSize };
    if (specialization) params.specialization = specialization;
    if (name) params.name = name;
    const response = await api.get('/api/doctors', { params });
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      seedAll();
      return paginateLocal(getLocalDoctors(), { pageIndex, pageSize, specialization, name });
    }
    throw err;
  }
};

export const getDoctorsBySpecialization = async (specialization, pageSize = 50) => {
  return getDoctors({ pageIndex: 1, pageSize, specialization });
};

export const getDoctorsByDepartment = async (departmentId, pageSize = 100) => {
  const data = await getDoctors({ pageIndex: 1, pageSize });
  return {
    ...data,
    data: (data.data || []).filter((d) => Number(d.departmentId) === Number(departmentId)),
  };
};

export const getDoctorById = async (id) => {
  try {
    const response = await api.get(`/api/doctors/${id}`);
    return response.data;
  } catch (err) {
    if (isOffline(err)) {
      seedAll();
      const doctors = getLocalDoctors();
      return doctors.find((d) => d.id === Number(id)) || null;
    }
    throw err;
  }
};

export const getDoctorSchedules = async (id) => {
  try {
    const response = await api.get(`/api/doctors/${id}/schedules`);
    return response.data;
  } catch {
    return [
      { dayOfWeek: 'Monday', startTime: '09:00', endTime: '13:00', isAvailable: true },
      { dayOfWeek: 'Wednesday', startTime: '10:00', endTime: '14:00', isAvailable: true },
      { dayOfWeek: 'Saturday', startTime: '09:00', endTime: '12:00', isAvailable: true },
    ];
  }
};

export const getDoctorQualifications = async (id) => {
  try {
    const response = await api.get(`/api/doctors/${id}/qualifications`);
    return response.data;
  } catch {
    return [
      { degree: 'MD', institution: 'Cairo University', country: 'Egypt', yearAwarded: 2005 },
      { degree: 'Board Certification', institution: 'Egyptian Medical Syndicate', country: 'Egypt', yearAwarded: 2010 },
    ];
  }
};

export const getKnownSpecializations = async () => {
  const data = await getDoctors({ pageIndex: 1, pageSize: 100 });
  const set = new Map();
  for (const d of data.data || []) {
    if (d.specialization) {
      set.set(d.specialization, {
        name: d.specialization,
        departmentId: d.departmentId,
        departmentName: d.departmentName,
      });
    }
  }
  return Array.from(set.values());
};
