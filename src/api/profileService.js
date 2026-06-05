const STORAGE_KEY = 'hms.profiles';

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const write = (profiles) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // ignore
  }
};

const DEFAULT_PROFILE = {
  phone: '',
  dateOfBirth: '',
  gender: '',
  bloodType: '',
  address: { street: '', city: '', country: '', postalCode: '' },
  allergies: [],
  medicalHistory: [],
  emergencyContacts: [],
};

export const getProfile = (userId) => {
  const profiles = read();
  return profiles[userId] || { ...DEFAULT_PROFILE };
};

export const updateProfile = (userId, data) => {
  const profiles = read();
  profiles[userId] = { ...profiles[userId], ...data };
  write(profiles);
  return profiles[userId];
};

export const seedProfile = (userId, data) => {
  const profiles = read();
  if (profiles[userId]) return profiles[userId];
  profiles[userId] = { ...DEFAULT_PROFILE, ...data };
  write(profiles);
  return profiles[userId];
};
