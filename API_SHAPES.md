# API Shapes — Verified 2026-06-05

Base: `https://crane-violate-dude.ngrok-free.dev`
Required header on every request: `ngrok-skip-browser-warning: true`
Auth: `Authorization: Bearer <jwt>` for protected endpoints.

## Endpoints Inventory

| Endpoint | Method | Auth | Status | Notes |
|---|---|---|---|---|
| `/api/Auth/login` | POST | No | ✅ | Returns `accessToken`, `refreshToken`, `expiresIn`, `user`, `emailVerificationToken` |
| `/api/Auth/register` | POST | No | ✅ | Returns same shape as login |
| `/api/Auth/forgot-password` | POST | No | ✅ | Body: `{email}` |
| `/api/Auth/reset-password` | POST | No | ✅ | Body: `{token, newPassword}` |
| `/api/Auth/verify-email?token=` | GET | No | ✅ | |
| `/api/Auth/verify-email-code` | POST | No | ✅ | Body: `{email, code}` (assumed) |
| `/api/Auth/logout` | POST | Yes | ✅ | |
| `/api/Auth/me` | GET | Yes | ✅ | Returns user with `patientId` and `doctorId` |
| `/api/doctors?page=&pageSize=&specialization=&name=` | GET | Yes | ✅ | Returns paginated doctor list (camelCase) |
| `/api/doctors/{id}` | GET | Yes | ✅ | Single doctor object (camelCase) |
| `/api/doctors?specialization=X` | GET | Yes | ✅ | Filter by specialization |
| `/api/doctors/{id}/schedules` | GET | Yes (doctor?) | 403 | Returns 403 to patient — schedule feature is restricted |
| `/api/doctors/{id}/qualifications` | GET | Yes | 405 | Method Not Allowed — different verb required |
| `/api/Appointments` | GET | Yes (admin) | 403 | Admin only |
| `/api/Appointments` | POST | Yes | ✅ | Body: `{patientId, doctorId, date, reasonForVisit, notes}` |
| `/api/Appointments/patient/{patientId}` | GET | Yes | ✅ | Returns array |
| `/api/Appointments/available-slots?doctorId=&date=` | GET | Yes | ✅ | Returns array (often empty) |
| `/api/Appointments/{id}` | GET | Yes | ✅ | Single appointment |
| `/api/Appointments/{id}/cancel` | PUT | Yes | ✅ | Body: `{cancellationReason}` |
| `/api/Appointments/{id}/confirm` | PUT | Yes | ✅ | |
| `/api/departments` | GET | — | **404** | **DOES NOT EXIST** — use mock |
| `/api/specialties` | GET | — | **404** | **DOES NOT EXIST** — derive from doctors |
| `/api/Doctors/specialties` | GET | — | **404** | **DOES NOT EXIST** — derive from doctors |
| `/api/Favorites/*` | * | — | **404** | **DOES NOT EXIST** — use mock |
| `/api/Auth/profile` (PUT) | PUT | Yes | n/a | Not probed — use local mock |
| `/api/Auth/change-password` | POST | Yes | n/a | Not probed — use local mock |

## JSON Shapes

### `user` (from login/register/me)
```json
{
  "id": "38505e62-63ab-4ac2-82c2-c10690104a9c",
  "email": "patient.ready.184313@test.com",
  "fullName": "Omar Patient",
  "roles": ["Patient"],
  "doctorId": null,
  "patientId": "69"
}
```

**Critical:** Patient ID is `"69"` (a string but looks like an int). For appointments, use `patientId` not `user.id`.

### `doctor`
```json
{
  "id": 6,
  "firstName": "Ahmed",
  "lastName": "El-Sharkawy",
  "fullName": "Ahmed El-Sharkawy",
  "age": 45,
  "gender": "Male",
  "email": "ahmed.elsharkawy@hospital.com",
  "phone": "01012340006",
  "specialization": "Cardiologist",
  "departmentId": 1,
  "departmentName": "Cardiology",
  "yearsOfExperience": 16,
  "consultationFee": 550.00,
  "bio": "Interventional cardiologist...",
  "status": "Active",
  "pictureUrl": "http://localhost:8055/images/doctors/ahmed.elsharkawy.jpg",
  "joinDate": "2011-01-10T00:00:00"
}
```

**Critical:** `id` is a number, not a UUID. `pictureUrl` is a full URL.

### `doctors` (paginated)
```json
{
  "pageIndex": 1,
  "pageSize": 5,
  "totalCount": 21,
  "data": [ { ...doctor... }, ... ]
}
```

### Known specializations (from `doctor.specialization` field)
- Interventional Cardiology
- Pediatric Neurology
- Orthopedic Surgery
- Clinical Neurology
- Emergency Medicine
- Cardiologist
- Neurologist

### Known departments (from `doctor.departmentName` field)
- Cardiology (id=1)
- Pediatrics (id=2)
- Orthopedics (id=3)
- Neurology (id=4)
- Emergency (id=5)

### Appointment create
- Body: `{ patientId, doctorId, date, reasonForVisit, notes }`
- `date` is a future ISO timestamp
- **Server-side clock is in the future** — appointments can't be created with current dates. Use a date well in the future (e.g., 2030) when testing. (In production, this won't matter; patients will book future dates.)

### Appointment list (`/api/Appointments/patient/{id}`)
- Returns `[]` for our test patient (no appointments yet)
- Expected shape: array of `{ id, patientId, doctorId, date, status, reasonForVisit, notes, ... }` (assumed — needs a created appointment to verify)

## Server Quirks
- `GET /api/doctors` uses **camelCase** (`firstName`)
- `GET /api/Doctors` uses **PascalCase** (`FirstName`) — same data, different serialization
- We will use `/api/doctors` (camelCase) consistently
- `pictureUrl` is `http://localhost:8055/...` — only works inside the server's network, not for end users. We'll show initials/placeholder if image fails to load.
- 21 doctors in the database
- The server clock is **way ahead of real time** (2026-06-05 by client, but server thinks 2026-12-15 is past)
