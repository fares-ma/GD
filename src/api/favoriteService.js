// Favorite doctor IDs are stored in localStorage as a fallback.
// TODO: Replace with real API call when backend adds /api/Favorites endpoints.
// All /api/Favorites/* paths currently return 404.

const STORAGE_KEY = 'favoriteDoctorIds';

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const write = (ids) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota errors
  }
};

export const getFavoriteIds = () => read();

export const isFavorite = (doctorId) => read().includes(Number(doctorId));

export const addFavorite = (doctorId) => {
  const ids = read();
  const id = Number(doctorId);
  if (!ids.includes(id)) {
    ids.push(id);
    write(ids);
  }
  return ids;
};

export const removeFavorite = (doctorId) => {
  const ids = read().filter((id) => id !== Number(doctorId));
  write(ids);
  return ids;
};

export const toggleFavorite = (doctorId) => {
  if (isFavorite(doctorId)) {
    removeFavorite(doctorId);
    return false;
  }
  addFavorite(doctorId);
  return true;
};
