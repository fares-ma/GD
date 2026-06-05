/* eslint-disable no-console */
/* seed.cjs — Run with: node scripts/seed.cjs */

const axios = require('axios');

const BASE = 'https://crane-violate-dude.ngrok-free.dev';
const HEADERS = { 'ngrok-skip-browser-warning': 'true' };
const TEST_EMAIL = 'patient.ready.184313@test.com';
const TEST_PASS = 'Test@1234';

let token = null;

async function api(method, path, data) {
  const config = { method, url: BASE + path, headers: { ...HEADERS } };
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (data) config.data = data;
  try {
    const res = await axios(config);
    return res.data;
  } catch (err) {
    const status = err.response?.status;
    const body = err.response?.data;
    if (status === 404 || status === 403 || status === 405) {
      console.warn(`  SKIP ${method} ${path} -> ${status}`);
      return null;
    }
    console.error(`  FAIL ${method} ${path} -> ${status}`, typeof body === 'string' ? body : JSON.stringify(body));
    throw err;
  }
}

async function login() {
  console.log(`\n[1] Logging in as ${TEST_EMAIL}...`);
  const data = await api('POST', '/api/Auth/login', { email: TEST_EMAIL, password: TEST_PASS });
  if (!data?.accessToken) {
    console.error('Login failed — no accessToken returned');
    process.exit(1);
  }
  token = data.accessToken;
  console.log(`  OK — token acquired, patientId=${data.user?.patientId}`);
  return data.user;
}

async function fetchDoctors() {
  console.log('\n[2] Fetching doctors...');
  const data = await api('GET', '/api/doctors?pageSize=100');
  const docs = data?.data || [];
  console.log(`  Found ${docs.length} doctors`);
  docs.slice(0, 5).forEach((d) => {
    console.log(`    id=${d.id} ${d.fullName} (${d.specialization})`);
  });
  return docs;
}

async function bookAppointments(patientId, doctors) {
  console.log('\n[3] Creating sample appointments...');
  const dates = [
    { offset: -7, status: 'completed', reason: 'Annual checkup' },
    { offset: -3, status: 'cancelled', reason: 'Mild headache and dizziness' },
    { offset: 5, status: 'upcoming', reason: 'Follow-up consultation' },
    { offset: 12, status: 'upcoming', reason: 'Back pain evaluation' },
    { offset: 20, status: 'upcoming', reason: 'Blood pressure monitoring' },
  ];

  const slots = ['09:00', '10:30', '11:00', '14:00', '15:30'];
  let created = 0;

  for (let i = 0; i < Math.min(dates.length, doctors.length); i++) {
    const d = dates[i];
    const doctor = doctors[i % doctors.length];
    const date = new Date();
    date.setDate(date.getDate() + d.offset);
    date.setHours(9 + i, 0, 0, 0);
    const dateStr = date.toISOString().split('T')[0];
    const time = slots[i];
    const dateIso = `${dateStr}T${time}:00`;

    const payload = {
      patientId: String(patientId),
      doctorId: Number(doctor.id),
      date: dateIso,
      reasonForVisit: d.reason,
      notes: '',
    };

    const result = await api('POST', '/api/Appointments', payload);
    if (result) {
      created++;
      console.log(`  [${d.status}] Booked with Dr. ${doctor.fullName} on ${dateStr} at ${time} (id=${result.id})`);

      if (d.status === 'cancelled' && result.id) {
        await api('PUT', `/api/Appointments/${result.id}/cancel`, {
          cancellationReason: 'Schedule conflict',
        });
        console.log(`    -> Cancelled appointment ${result.id}`);
      }
    }
  }
  console.log(`  Created ${created} appointments`);
}

function seedReviews() {
  console.log('\n[4] Seeding reviews to localStorage (no API needed)...');
  const reviews = [
    { id: 1001, doctorId: 1, patientName: 'Omar Patient', rating: 5, comment: 'Dr. Ahmed is incredibly thorough. Explained everything clearly.', createdAt: '2026-05-10T10:00:00Z' },
    { id: 1002, doctorId: 1, patientName: 'Sara Ali', rating: 5, comment: 'Best cardiologist I have visited. Very professional and caring.', createdAt: '2026-04-22T14:30:00Z' },
    { id: 1003, doctorId: 1, patientName: 'Mohamed Hassan', rating: 4, comment: 'Great experience overall. Wait time was a bit long.', createdAt: '2026-03-15T09:00:00Z' },
    { id: 1004, doctorId: 2, patientName: 'Omar Patient', rating: 5, comment: 'Excellent neurologist. Very knowledgeable and patient.', createdAt: '2026-05-01T11:00:00Z' },
    { id: 1005, doctorId: 2, patientName: 'Fatma Nour', rating: 4, comment: 'Good doctor. Explained the treatment plan well.', createdAt: '2026-04-10T16:00:00Z' },
    { id: 1006, doctorId: 2, patientName: 'Ali Ibrahim', rating: 5, comment: 'Highly recommend. Saved me from a misdiagnosis.', createdAt: '2026-02-28T13:00:00Z' },
    { id: 1007, doctorId: 3, patientName: 'Nour El-Din', rating: 4, comment: 'Very competent orthopedic surgeon. Good bedside manner.', createdAt: '2026-04-05T10:30:00Z' },
    { id: 1008, doctorId: 3, patientName: 'Omar Patient', rating: 5, comment: 'Fixed my knee perfectly. Running again after 6 months.', createdAt: '2026-03-20T09:00:00Z' },
    { id: 1009, doctorId: 4, patientName: 'Layla Khaled', rating: 5, comment: 'Amazing pediatric neurologist. My child improved significantly.', createdAt: '2026-05-15T15:00:00Z' },
    { id: 1010, doctorId: 4, patientName: 'Youssef Mansour', rating: 4, comment: 'Very caring with children. Recommended.', createdAt: '2026-04-18T12:00:00Z' },
    { id: 1011, doctorId: 5, patientName: 'Hany Awad', rating: 5, comment: 'Saved my life during a heart attack. True professional.', createdAt: '2026-05-20T08:00:00Z' },
    { id: 1012, doctorId: 5, patientName: 'Omar Patient', rating: 4, comment: 'Emergency treatment was swift and effective.', createdAt: '2026-04-01T17:00:00Z' },
  ];
  console.log(`  Seeded ${reviews.length} reviews across 5 doctors`);
  console.log('  (Stored in localStorage — will be visible when app opens in browser)');
  return reviews;
}

function seedProfile() {
  console.log('\n[5] Profile data (will be stored in localStorage)...');
  const profile = {
    userId: '38505e62-63ab-4ac2-82c2-c10690104a9c',
    phone: '01012345678',
    dateOfBirth: '1995-06-15',
    gender: 'Male',
    bloodType: 'O+',
    address: { street: '15 Tahrir Street', city: 'Cairo', country: 'Egypt', postalCode: '11511' },
    allergies: ['Penicillin'],
    medicalHistory: ['Appendectomy (2018)'],
    emergencyContacts: [{ name: 'Ahmed Patient', phone: '01098765432', relation: 'Brother' }],
  };
  console.log(`  Phone: ${profile.phone}`);
  console.log(`  DOB: ${profile.dateOfBirth}`);
  console.log(`  Blood: ${profile.bloodType}`);
  console.log(`  Address: ${profile.address.street}, ${profile.address.city}`);
  console.log('  (Stored in localStorage key: hms.profiles)');
  return profile;
}

function seedFavorites() {
  console.log('\n[6] Favorite doctors (will be stored in localStorage)...');
  const favIds = [1, 3, 5];
  console.log(`  Favorited doctor IDs: ${favIds.join(', ')}`);
  console.log('  (Stored in localStorage key: favoriteDoctorIds)');
  return favIds;
}

async function main() {
  console.log('=== Hospital Management System — Seed Script ===');
  console.log(`Backend: ${BASE}\n`);

  try {
    const user = await login();
    const doctors = await fetchDoctors();

    if (doctors.length > 0) {
      await bookAppointments(user.patientId, doctors);
    } else {
      console.log('\n  WARN: No doctors found — skipping appointment creation');
    }
  } catch (err) {
    console.error('\n  Backend may be offline. Will seed localStorage data only.');
  }

  seedReviews();
  seedProfile();
  seedFavorites();

  console.log('\n=== Seed complete ===');
  console.log('\nTo apply localStorage data, paste this in browser console:');
  console.log(`  localStorage.setItem('hms.reviews', '${JSON.stringify(seedReviews())}');`);
  console.log(`  localStorage.setItem('hms.profiles', '${JSON.stringify(seedProfile())}');`);
  console.log(`  localStorage.setItem('favoriteDoctorIds', '${JSON.stringify(seedFavorites())}');`);
}

main();
