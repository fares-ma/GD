const STORAGE_KEY = 'hms.reviews';

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const write = (reviews) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // ignore
  }
};

export const getReviewsByDoctor = (doctorId) => {
  return read().filter((r) => r.doctorId === Number(doctorId));
};

export const getReviewsByPatient = (patientName) => {
  return read().filter((r) => r.patientName === patientName);
};

export const getAverageRating = (doctorId) => {
  const reviews = getReviewsByDoctor(doctorId);
  if (reviews.length === 0) return null;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
};

export const getReviewCount = (doctorId) => {
  return getReviewsByDoctor(doctorId).length;
};

export const addReview = ({ doctorId, patientName, rating, comment }) => {
  const reviews = read();
  const newReview = {
    id: Date.now(),
    doctorId: Number(doctorId),
    patientName: patientName || 'Anonymous',
    rating: Math.min(5, Math.max(1, Number(rating))),
    comment: comment || '',
    createdAt: new Date().toISOString(),
  };
  reviews.push(newReview);
  write(reviews);
  return newReview;
};

export const hasPatientReviewed = (doctorId, patientName) => {
  return read().some(
    (r) => r.doctorId === Number(doctorId) && r.patientName === patientName
  );
};

export const seedReviews = (reviews) => {
  const existing = read();
  if (existing.length > 0) return existing;
  write(reviews);
  return reviews;
};
