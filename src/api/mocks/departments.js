// Mock departments — used when /api/departments returns 404
// TODO: Replace with real API call when backend adds /api/departments endpoint
// Shape mirrors what we expect from the backend (id, name, description, icon)

export const MOCK_DEPARTMENTS = [
  {
    id: 1,
    name: 'Cardiology',
    description: 'Diagnosis and treatment of heart and cardiovascular conditions.',
    icon: 'heart',
    doctorCount: 0,
  },
  {
    id: 2,
    name: 'Pediatrics',
    description: 'Medical care for infants, children, and adolescents.',
    icon: 'baby',
    doctorCount: 0,
  },
  {
    id: 3,
    name: 'Orthopedics',
    description: 'Care of the musculoskeletal system — bones, joints, and muscles.',
    icon: 'bone',
    doctorCount: 0,
  },
  {
    id: 4,
    name: 'Neurology',
    description: 'Disorders of the nervous system, brain, and spinal cord.',
    icon: 'brain',
    doctorCount: 0,
  },
  {
    id: 5,
    name: 'Emergency',
    description: 'Immediate care for acute illness and injury.',
    icon: 'plus',
    doctorCount: 0,
  },
  {
    id: 6,
    name: 'Dermatology',
    description: 'Skin, hair, and nail conditions.',
    icon: 'skin',
    doctorCount: 0,
  },
  {
    id: 7,
    name: 'Internal Medicine',
    description: 'Comprehensive care for adults with complex conditions.',
    icon: 'stethoscope',
    doctorCount: 0,
  },
  {
    id: 8,
    name: 'Ophthalmology',
    description: 'Eye and vision care.',
    icon: 'eye',
    doctorCount: 0,
  },
];

export const MOCK_SPECIALTIES = [
  { name: 'Cardiology', icon: 'heart', color: 'red' },
  { name: 'Neurology', icon: 'brain', color: 'purple' },
  { name: 'Pediatrics', icon: 'baby', color: 'pink' },
  { name: 'Orthopedics', icon: 'bone', color: 'amber' },
  { name: 'Dermatology', icon: 'skin', color: 'orange' },
  { name: 'Ophthalmology', icon: 'eye', color: 'sky' },
  { name: 'Emergency Medicine', icon: 'plus', color: 'rose' },
  { name: 'Internal Medicine', icon: 'stethoscope', color: 'teal' },
  { name: 'Surgery', icon: 'scalpel', color: 'slate' },
  { name: 'Psychiatry', icon: 'mind', color: 'indigo' },
];
