export const MOCK_USER = {
  id: '38505e62-63ab-4ac2-82c2-c10690104a9c',
  email: 'patient.ready.184313@test.com',
  fullName: 'Omar Patient',
  roles: ['Patient'],
  doctorId: null,
  patientId: '69',
};

export const MOCK_TOKEN = 'mock-jwt-token-for-offline-use';

export const MOCK_DOCTORS = [
  { id: 1, firstName: 'Ahmed', lastName: 'El-Sharkawy', fullName: 'Ahmed El-Sharkawy', age: 45, gender: 'Male', email: 'ahmed.elsharkawy@hospital.com', phone: '01012340006', specialization: 'Cardiologist', departmentId: 1, departmentName: 'Cardiology', yearsOfExperience: 16, consultationFee: 550, bio: 'Interventional cardiologist with 16 years of experience in cardiac catheterization and heart failure management.', status: 'Active', pictureUrl: '', joinDate: '2011-01-10T00:00:00' },
  { id: 2, firstName: 'Fatma', lastName: 'Hassan', fullName: 'Fatma Hassan', age: 38, gender: 'Female', email: 'fatma.hassan@hospital.com', phone: '01012340007', specialization: 'Neurologist', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 12, consultationFee: 600, bio: 'Specialist in neurodegenerative disorders and epilepsy management.', status: 'Active', pictureUrl: '', joinDate: '2014-03-15T00:00:00' },
  { id: 3, firstName: 'Mohamed', lastName: 'Saeed', fullName: 'Mohamed Saeed', age: 50, gender: 'Male', email: 'mohamed.saeed@hospital.com', phone: '01012340008', specialization: 'Orthopedic Surgery', departmentId: 3, departmentName: 'Orthopedics', yearsOfExperience: 22, consultationFee: 700, bio: 'Orthopedic surgeon specializing in joint replacement and sports medicine.', status: 'Active', pictureUrl: '', joinDate: '2004-06-20T00:00:00' },
  { id: 4, firstName: 'Nour', lastName: 'El-Din', fullName: 'Nour El-Din', age: 42, gender: 'Male', email: 'nour.eldin@hospital.com', phone: '01012340009', specialization: 'Pediatric Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 15, consultationFee: 550, bio: 'Pediatric neurologist with expertise in developmental disorders and childhood epilepsy.', status: 'Active', pictureUrl: '', joinDate: '2011-09-01T00:00:00' },
  { id: 5, firstName: 'Hany', lastName: 'Awad', fullName: 'Hany Awad', age: 55, gender: 'Male', email: 'hany.awad@hospital.com', phone: '01012340010', specialization: 'Interventional Cardiology', departmentId: 1, departmentName: 'Cardiology', yearsOfExperience: 25, consultationFee: 800, bio: 'Senior interventional cardiologist. Pioneer in minimally invasive cardiac procedures.', status: 'Active', pictureUrl: '', joinDate: '2001-01-15T00:00:00' },
  { id: 6, firstName: 'Sara', lastName: 'Ali', fullName: 'Sara Ali', age: 35, gender: 'Female', email: 'sara.ali@hospital.com', phone: '01012340011', specialization: 'Clinical Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 9, consultationFee: 450, bio: 'Clinical neurologist focused on stroke prevention and headache disorders.', status: 'Active', pictureUrl: '', joinDate: '2017-02-10T00:00:00' },
  { id: 7, firstName: 'Khaled', lastName: 'Mahmoud', fullName: 'Khaled Mahmoud', age: 48, gender: 'Male', email: 'khaled.mahmoud@hospital.com', phone: '01012340012', specialization: 'Emergency Medicine', departmentId: 5, departmentName: 'Emergency', yearsOfExperience: 20, consultationFee: 400, bio: 'Emergency medicine specialist with experience in trauma and critical care.', status: 'Active', pictureUrl: '', joinDate: '2006-04-05T00:00:00' },
  { id: 8, firstName: 'Layla', lastName: 'Khaled', fullName: 'Layla Khaled', age: 40, gender: 'Female', email: 'layla.khaled@hospital.com', phone: '01012340013', specialization: 'Cardiologist', departmentId: 1, departmentName: 'Cardiology', yearsOfExperience: 14, consultationFee: 550, bio: 'Non-invasive cardiologist specializing in echocardiography and preventive cardiology.', status: 'Active', pictureUrl: '', joinDate: '2012-07-20T00:00:00' },
  { id: 9, firstName: 'Youssef', lastName: 'Mansour', fullName: 'Youssef Mansour', age: 33, gender: 'Male', email: 'youssef.mansour@hospital.com', phone: '01012340014', specialization: 'Pediatric Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 7, consultationFee: 450, bio: 'Pediatric neurologist with special interest in autism spectrum disorders.', status: 'Active', pictureUrl: '', joinDate: '2019-01-10T00:00:00' },
  { id: 10, firstName: 'Amira', lastName: 'Kamel', fullName: 'Amira Kamel', age: 37, gender: 'Female', email: 'amira.kamel@hospital.com', phone: '01012340015', specialization: 'Orthopedic Surgery', departmentId: 3, departmentName: 'Orthopedics', yearsOfExperience: 11, consultationFee: 600, bio: 'Orthopedic surgeon specializing in spine surgery and minimally invasive techniques.', status: 'Active', pictureUrl: '', joinDate: '2015-08-15T00:00:00' },
  { id: 11, firstName: 'Omar', lastName: 'Farouk', fullName: 'Omar Farouk', age: 52, gender: 'Male', email: 'omar.farouk@hospital.com', phone: '01012340016', specialization: 'Emergency Medicine', departmentId: 5, departmentName: 'Emergency', yearsOfExperience: 24, consultationFee: 450, bio: 'Emergency medicine consultant with extensive experience in disaster medicine.', status: 'Active', pictureUrl: '', joinDate: '2002-03-01T00:00:00' },
  { id: 12, firstName: 'Mariam', lastName: 'Hussein', fullName: 'Mariam Hussein', age: 44, gender: 'Female', email: 'mariam.hussein@hospital.com', phone: '01012340017', specialization: 'Cardiologist', departmentId: 1, departmentName: 'Cardiology', yearsOfExperience: 18, consultationFee: 650, bio: 'Electrophysiologist specializing in arrhythmia management and device implantation.', status: 'Active', pictureUrl: '', joinDate: '2008-11-10T00:00:00' },
  { id: 13, firstName: 'Tarek', lastName: 'Ibrahim', fullName: 'Tarek Ibrahim', age: 46, gender: 'Male', email: 'tarek.ibrahim@hospital.com', phone: '01012340018', specialization: 'Clinical Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 19, consultationFee: 550, bio: 'Neurologist specializing in multiple sclerosis and neuroimmunology.', status: 'Active', pictureUrl: '', joinDate: '2007-05-20T00:00:00' },
  { id: 14, firstName: 'Heba', lastName: 'Nasser', fullName: 'Heba Nasser', age: 36, gender: 'Female', email: 'heba.nasser@hospital.com', phone: '01012340019', specialization: 'Pediatric Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 10, consultationFee: 500, bio: 'Specialist in pediatric movement disorders and neuromuscular diseases.', status: 'Active', pictureUrl: '', joinDate: '2016-09-05T00:00:00' },
  { id: 15, firstName: 'Ashraf', lastName: 'Gaber', fullName: 'Ashraf Gaber', age: 58, gender: 'Male', email: 'ashraf.gaber@hospital.com', phone: '01012340020', specialization: 'Orthopedic Surgery', departmentId: 3, departmentName: 'Orthopedics', yearsOfExperience: 28, consultationFee: 750, bio: 'Senior orthopedic surgeon. Expert in complex fracture management and arthroscopy.', status: 'Active', pictureUrl: '', joinDate: '1998-02-01T00:00:00' },
  { id: 16, firstName: 'Dina', lastName: 'Ramadan', fullName: 'Dina Ramadan', age: 34, gender: 'Female', email: 'dina.ramadan@hospital.com', phone: '01012340021', specialization: 'Emergency Medicine', departmentId: 5, departmentName: 'Emergency', yearsOfExperience: 8, consultationFee: 350, bio: 'Emergency medicine physician with focus on pediatric emergency care.', status: 'Active', pictureUrl: '', joinDate: '2018-04-15T00:00:00' },
  { id: 17, firstName: 'Walid', lastName: 'Salem', fullName: 'Walid Salem', age: 41, gender: 'Male', email: 'walid.salem@hospital.com', phone: '01012340022', specialization: 'Cardiologist', departmentId: 1, departmentName: 'Cardiology', yearsOfExperience: 15, consultationFee: 550, bio: 'Interventional cardiologist with expertise in structural heart interventions.', status: 'Active', pictureUrl: '', joinDate: '2011-06-01T00:00:00' },
  { id: 18, firstName: 'Nada', lastName: 'Youssef', fullName: 'Nada Youssef', age: 39, gender: 'Female', email: 'nada.youssef@hospital.com', phone: '01012340023', specialization: 'Clinical Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 13, consultationFee: 500, bio: 'Neurologist focused on neuro-oncology and brain tumor management.', status: 'Active', pictureUrl: '', joinDate: '2013-08-10T00:00:00' },
  { id: 19, firstName: 'Islam', lastName: 'Abdel-Fattah', fullName: 'Islam Abdel-Fattah', age: 47, gender: 'Male', email: 'islam.af@hospital.com', phone: '01012340024', specialization: 'Orthopedic Surgery', departmentId: 3, departmentName: 'Orthopedics', yearsOfExperience: 21, consultationFee: 650, bio: 'Pediatric orthopedic surgeon specializing in congenital deformities.', status: 'Active', pictureUrl: '', joinDate: '2005-01-20T00:00:00' },
  { id: 20, firstName: 'Salma', lastName: 'Barakat', fullName: 'Salma Barakat', age: 32, gender: 'Female', email: 'salma.barakat@hospital.com', phone: '01012340025', specialization: 'Pediatric Neurology', departmentId: 4, departmentName: 'Neurology', yearsOfExperience: 6, consultationFee: 400, bio: 'Fellow in pediatric neurology with interest in neurogenetics.', status: 'Active', pictureUrl: '', joinDate: '2020-07-01T00:00:00' },
  { id: 21, firstName: 'Mostafa', lastName: 'Hegazy', fullName: 'Mostafa Hegazy', age: 53, gender: 'Male', email: 'mostafa.hegazy@hospital.com', phone: '01012340026', specialization: 'Emergency Medicine', departmentId: 5, departmentName: 'Emergency', yearsOfExperience: 26, consultationFee: 500, bio: 'Emergency medicine consultant and trauma team leader.', status: 'Active', pictureUrl: '', joinDate: '2000-09-15T00:00:00' },
];

export function generateMockAppointments(patientId) {
  const now = new Date();
  return [
    {
      id: 101,
      patientId: String(patientId),
      doctorId: 1,
      date: new Date(now.getTime() - 7 * 86400000).toISOString().replace(/\.\d{3}Z$/, '').replace('Z', ''),
      status: 'Completed',
      reasonForVisit: 'Annual cardiac checkup',
      notes: '',
    },
    {
      id: 102,
      patientId: String(patientId),
      doctorId: 2,
      date: new Date(now.getTime() - 3 * 86400000).toISOString().replace(/\.\d{3}Z$/, '').replace('Z', ''),
      status: 'Cancelled',
      reasonForVisit: 'Persistent headaches for two weeks',
      notes: '',
    },
    {
      id: 103,
      patientId: String(patientId),
      doctorId: 5,
      date: new Date(now.getTime() + 5 * 86400000).toISOString().replace(/\.\d{3}Z$/, '').replace('Z', ''),
      status: 'Confirmed',
      reasonForVisit: 'Follow-up after catheterization',
      notes: '',
    },
    {
      id: 104,
      patientId: String(patientId),
      doctorId: 3,
      date: new Date(now.getTime() + 12 * 86400000).toISOString().replace(/\.\d{3}Z$/, '').replace('Z', ''),
      status: 'Pending',
      reasonForVisit: 'Lower back pain evaluation',
      notes: '',
    },
    {
      id: 105,
      patientId: String(patientId),
      doctorId: 8,
      date: new Date(now.getTime() + 20 * 86400000).toISOString().replace(/\.\d{3}Z$/, '').replace('Z', ''),
      status: 'Pending',
      reasonForVisit: 'Blood pressure monitoring',
      notes: '',
    },
  ];
}

export function seedAll() {
  const KEY_TOKEN = 'token';
  const KEY_USER = 'user';
  const KEY_DOCTORS = 'hms.doctors';
  const KEY_APPOINTMENTS = 'hms.appointments';

  if (!localStorage.getItem(KEY_DOCTORS)) {
    localStorage.setItem(KEY_DOCTORS, JSON.stringify(MOCK_DOCTORS));
  }

  if (!localStorage.getItem(KEY_APPOINTMENTS)) {
    localStorage.setItem(KEY_APPOINTMENTS, JSON.stringify(generateMockAppointments('69')));
  }

  if (!localStorage.getItem('hms.reviews')) {
    const reviews = [
      { id: 1001, doctorId: 1, patientName: 'Omar Patient', rating: 5, comment: 'Dr. Ahmed is incredibly thorough. Explained everything clearly.', createdAt: '2026-05-10T10:00:00Z' },
      { id: 1002, doctorId: 1, patientName: 'Sara Ali', rating: 5, comment: 'Best cardiologist I have visited. Very professional.', createdAt: '2026-04-22T14:30:00Z' },
      { id: 1003, doctorId: 1, patientName: 'Mohamed Hassan', rating: 4, comment: 'Great experience overall. Wait time was a bit long.', createdAt: '2026-03-15T09:00:00Z' },
      { id: 1004, doctorId: 2, patientName: 'Omar Patient', rating: 5, comment: 'Excellent neurologist. Very knowledgeable and patient.', createdAt: '2026-05-01T11:00:00Z' },
      { id: 1005, doctorId: 2, patientName: 'Fatma Nour', rating: 4, comment: 'Good doctor. Explained the treatment plan well.', createdAt: '2026-04-10T16:00:00Z' },
      { id: 1006, doctorId: 2, patientName: 'Ali Ibrahim', rating: 5, comment: 'Highly recommend. Saved me from a misdiagnosis.', createdAt: '2026-02-28T13:00:00Z' },
      { id: 1007, doctorId: 3, patientName: 'Nour El-Din', rating: 4, comment: 'Very competent orthopedic surgeon. Good bedside manner.', createdAt: '2026-04-05T10:30:00Z' },
      { id: 1008, doctorId: 3, patientName: 'Omar Patient', rating: 5, comment: 'Fixed my knee perfectly. Running again after 6 months.', createdAt: '2026-03-20T09:00:00Z' },
      { id: 1009, doctorId: 4, patientName: 'Layla Khaled', rating: 5, comment: 'Amazing pediatric neurologist. My child improved significantly.', createdAt: '2026-05-15T15:00:00Z' },
      { id: 1010, doctorId: 5, patientName: 'Hany Awad', rating: 5, comment: 'Saved my life during a heart attack. True professional.', createdAt: '2026-05-20T08:00:00Z' },
      { id: 1011, doctorId: 5, patientName: 'Omar Patient', rating: 4, comment: 'Emergency treatment was swift and effective.', createdAt: '2026-04-01T17:00:00Z' },
      { id: 1012, doctorId: 7, patientName: 'Omar Patient', rating: 5, comment: 'Best ER doctor. Fast and accurate diagnosis.', createdAt: '2026-03-10T12:00:00Z' },
    ];
    localStorage.setItem('hms.reviews', JSON.stringify(reviews));
  }

  if (!localStorage.getItem('favoriteDoctorIds')) {
    localStorage.setItem('favoriteDoctorIds', JSON.stringify([1, 3, 5]));
  }

  if (!localStorage.getItem('hms.profiles')) {
    const profiles = {
      '38505e62-63ab-4ac2-82c2-c10690104a9c': {
        phone: '01012345678',
        dateOfBirth: '1995-06-15',
        gender: 'Male',
        bloodType: 'O+',
        address: { street: '15 Tahrir Street', city: 'Cairo', country: 'Egypt', postalCode: '11511' },
        allergies: ['Penicillin'],
        medicalHistory: ['Appendectomy (2018)'],
        emergencyContacts: [{ name: 'Ahmed Patient', phone: '01098765432', relation: 'Brother' }],
      },
    };
    localStorage.setItem('hms.profiles', JSON.stringify(profiles));
  }
}
