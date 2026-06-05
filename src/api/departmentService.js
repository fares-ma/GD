import api from './config';
import { MOCK_DEPARTMENTS } from './mocks/departments';

// TODO: Replace mock fallback with real endpoint when backend adds /api/departments
// Today the endpoint returns 404. Until it's available, the UI uses MOCK_DEPARTMENTS.

export const getDepartments = async () => {
  try {
    const response = await api.get('/api/departments');
    return response.data;
  } catch (err) {
    if (err.response?.status === 404) {
      // eslint-disable-next-line no-console
      console.warn('[departmentService] /api/departments not available, using mock data');
      return MOCK_DEPARTMENTS;
    }
    throw err;
  }
};

export const getDepartmentsWithDoctorCount = async () => {
  try {
    const response = await api.get('/api/departments');
    return response.data;
  } catch {
    // Derive department data from doctors list
    try {
      const docRes = await api.get('/api/doctors', { params: { pageIndex: 1, pageSize: 100 } });
      const docs = docRes.data?.data || [];
      const deptMap = new Map();
      for (const d of docs) {
        const id = d.departmentId;
        const name = d.departmentName;
        if (id && name) {
          if (deptMap.has(id)) {
            deptMap.get(id).doctorCount++;
          } else {
            deptMap.set(id, { id, name, doctorCount: 1, description: MOCK_DEPARTMENTS.find((m) => m.id === id)?.description || '' });
          }
        }
      }
      return Array.from(deptMap.values());
    } catch {
      return MOCK_DEPARTMENTS;
    }
  }
};

export const getDepartmentById = async (id) => {
  const departments = await getDepartments();
  return departments.find((d) => d.id === Number(id)) || null;
};

export const getDepartmentByName = async (name) => {
  const departments = await getDepartments();
  return (
    departments.find((d) => d.name.toLowerCase() === String(name).toLowerCase()) || null
  );
};
