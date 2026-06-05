# 📋 Plan — ربط Frontend بـ Backend
### Hospital Management System — "Healing"

---

## 🌐 معلومات الـ Backend

- **Base URL:** `https://crane-violate-dude.ngrok-free.dev`
- **Swagger UI:** `https://crane-violate-dude.ngrok-free.dev/swagger/index.html`
- **Swagger JSON:** `https://crane-violate-dude.ngrok-free.dev/swagger/v1/swagger.json`
- **مهم:** كل request لازم يحتوي على header: `ngrok-skip-browser-warning: true`

---

## 📦 ملفات أُنشئت بالفعل ✅

| الملف | الحالة | الوصف |
|-------|--------|-------|
| `src/api/config.js` | ✅ تم | Axios instance مع base URL و token interceptor |
| `src/api/authService.js` | ✅ تم | كل API calls للـ Auth |
| `src/context/AuthContext.jsx` | ✅ تم | React Context لإدارة الـ auth state |
| `src/main.jsx` | ✅ تم | AuthProvider مضاف |
| `src/Component/Login/Login.jsx` | ✅ تم | Login (Doctor/Admin) مربوط بـ API |
| `src/Component/LoginPatient/LoginPatient.jsx` | ✅ تم | Login (Patient) مربوط بـ API |
| `src/Component/SignUpPatient/SignUpPatient.jsx` | ✅ تم | SignUp Patient مربوط بـ API مع كل الحقول |
| `src/Component/SignUpDoctor/SignUpDoctor.jsx` | ✅ تم | SignUp Doctor مربوط بـ API |
| `src/Component/ForgetPassword/ForgetPassword.jsx` | ✅ تم | Forget Password مربوط بـ API |
| `src/Component/NewPassword/NewPassword.jsx` | ✅ تم | Reset Password مربوط بـ API (token من URL) |
| `src/Component/Verify/Verify.jsx` | ✅ تم | Email Verification مربوط بـ API |

---

## 🗂️ API Endpoints المجمّعة من الـ Swagger

### 🔐 Auth — `/api/Auth`

| Method | Endpoint | Body | الوصف |
|--------|----------|------|-------|
| POST | `/api/Auth/login` | `{ email, password }` | تسجيل الدخول → يرجع token |
| POST | `/api/Auth/register` | `RegisterDto` (انظر تفاصيل أدناه) | إنشاء حساب جديد |
| POST | `/api/Auth/forgot-password` | `{ email }` | نسيان كلمة المرور |
| POST | `/api/Auth/reset-password` | `{ token, newPassword }` | إعادة تعيين كلمة المرور |
| GET | `/api/Auth/verify-email?token=...` | query param | التحقق من الإيميل |
| POST | `/api/Auth/logout` | — | تسجيل الخروج |
| POST | `/api/Auth/refresh` | `{ refreshToken }` | تجديد الـ token |
| GET | `/api/Auth/me` | — (bearer token) | بيانات المستخدم الحالي |
| DELETE | `/api/Auth/lockout/{userId}` | path param | رفع الحظر عن مستخدم |

---

#### تفاصيل `RegisterDto` (مهم جداً)

```json
{
  "firstName": "string (2-50 chars, letters only)",
  "lastName": "string (2-50 chars, letters only)",
  "email": "string (email format)",
  "password": "string (8-100 chars)",
  "role": "Patient | Doctor | Nurse | Receptionist | HospitalAdmin | SuperAdmin",
  "patientId": null,
  "doctorId": null,
  "patientInfo": {
    "phone": "string (11-15 chars)",
    "dateOfBirth": "datetime string",
    "gender": "Male | Female",
    "nationalId": "string (exactly 14 chars)",
    "address": {
      "street": "string",
      "city": "string",
      "country": "string",
      "postalCode": "string"
    }
  }
}
```

> **ملاحظة:** `patientInfo` مطلوبة فقط لو role = "Patient"

---

#### تفاصيل `LoginDto`

```json
{
  "email": "string",
  "password": "string"
}
```

#### تفاصيل `ForgetPasswordDto`

```json
{
  "email": "string"
}
```

#### تفاصيل `ResetPasswordDto`

```json
{
  "token": "string",
  "newPassword": "string (min 8 chars)"
}
```

---

### 👨‍⚕️ Doctors — `/api/doctors`

| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/doctors` | قائمة الأطباء (paginated) |
| POST | `/api/doctors` | إضافة طبيب جديد |
| GET | `/api/doctors/{id}` | تفاصيل طبيب |
| PUT | `/api/doctors/{id}` | تعديل بيانات طبيب |
| GET | `/api/doctors/{id}/schedules` | جداول الطبيب |
| POST | `/api/doctors/{id}/schedules` | إضافة جدول |
| GET | `/api/doctors/{id}/qualifications` | مؤهلات الطبيب |
| POST | `/api/doctors/{id}/qualifications` | إضافة مؤهل |

---

### 🏥 Appointments — `/api/Appointments`

| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/Appointments` | حجز موعد جديد |
| GET | `/api/Appointments` | قائمة المواعيد (paginated + filters) |
| GET | `/api/Appointments/{id}` | تفاصيل موعد |
| GET | `/api/Appointments/patient/{patientId}` | مواعيد مريض |
| GET | `/api/Appointments/doctor/{doctorId}` | مواعيد طبيب |
| GET | `/api/Appointments/available-slots?doctorId=&date=` | الأوقات المتاحة |
| PUT | `/api/Appointments/{id}/confirm` | تأكيد موعد |
| PUT | `/api/Appointments/{id}/complete` | إتمام موعد |
| PUT | `/api/Appointments/{id}/cancel` | إلغاء موعد |
| PUT | `/api/Appointments/{id}/no-show` | تغيب عن الموعد |
| GET | `/api/Appointments/doctor/{doctorId}/patients` | مرضى الطبيب |

---

### 🧑‍🤝‍🧑 Patients — `/api/patients`

| Method | Endpoint | الوصف |
|--------|----------|-------|
| GET | `/api/patients` | قائمة المرضى |
| POST | `/api/patients` | إضافة مريض |
| GET | `/api/patients/{id}` | تفاصيل مريض |
| PUT | `/api/patients/{id}` | تعديل بيانات |
| GET/POST | `/api/patients/{patientId}/allergies` | حساسيات المريض |
| GET/POST | `/api/patients/{patientId}/medical-history` | التاريخ المرضي |
| GET/POST | `/api/patients/{patientId}/emergency-contacts` | جهات الطوارئ |

---

### 🛏️ Admissions — `/api/admissions`

| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/admissions` | إنشاء دخول |
| GET | `/api/admissions/{id}` | تفاصيل دخول |
| GET | `/api/admissions/active` | الدخولات الحالية |
| GET | `/api/admissions/patient/{patientId}` | دخولات مريض |
| PUT | `/api/admissions/{id}/discharge` | خروج المريض |
| POST | `/api/admissions/{id}/transfer` | نقل السرير |

---

### 💊 Medical Records — `/api/medical-records`

| Method | Endpoint | الوصف |
|--------|----------|-------|
| POST | `/api/medical-records` | إنشاء سجل طبي |
| GET | `/api/medical-records/{id}` | تفاصيل سجل |
| PUT | `/api/medical-records/{id}` | تعديل سجل |
| GET/POST | `/api/medical-records/{recordId}/prescriptions` | الروشتات |
| GET/POST | `/api/medical-records/{recordId}/vital-signs` | العلامات الحيوية |
| GET/POST | `/api/medical-records/{recordId}/lab-orders` | طلبات المختبر |

---

### 🏢 Departments, Wards, Beds

| Controller | Endpoints الأساسية |
|------------|---------------------|
| Department | CRUD على `/api/departments` |
| Ward | CRUD على `/api/wards` + rooms |
| Bed | `/api/beds/available`, `/api/beds/{id}/status` |

---

### 💰 Billing & Payments

| Controller | الوصف |
|------------|-------|
| Invoices | إنشاء وعرض الفواتير |
| Payments | تسجيل المدفوعات (Cash/Card) |
| Insurance Claims | رفع وتتبع مطالبات التأمين |

---

## 🖥️ Frontend — مكونات الـ React

### مسارات الـ Router (App.jsx)

| Path | Component | الحالة |
|------|-----------|--------|
| `/` | Login (Doctor/Admin) | يحتاج ربط |
| `/Login` | LoginPatient | يحتاج ربط |
| `/SignUp` | SignUp | يحتاج مراجعة |
| `/Patient` | SignUpPatient | يحتاج ربط |
| `/Doctor` | SignUpDoctor | يحتاج ربط |
| `/ForgetPassword` | ForgetPassword | يحتاج ربط |
| `/checkEmail` | CheckEmail | شاشة إعلامية (لا تحتاج ربط) |
| `/verify` | Verify | يحتاج ربط |
| `/NewPassword` | NewPassword | يحتاج ربط |
| `/home` | Home (داخل Layouts) | يحتاج fetch بيانات |
| `/Doctors` | Doctors | يحتاج fetch بيانات |
| `/Appointement` | Appointement | يحتاج ربط |
| `/FavoriteDoctors` | FavoriteDoctors | يحتاج ربط |
| `/DoctorsProfile` | DoctorsProfile | يحتاج ربط |

---

## 🛠️ الخطوات التفصيلية للتنفيذ

### ✅ المرحلة 1 — البنية التحتية (مكتملة)

- [x] إنشاء `src/api/config.js` — Axios instance
- [x] إنشاء `src/api/authService.js` — Auth API functions
- [x] إنشاء `src/context/AuthContext.jsx` — Auth state
- [x] تحديث `src/main.jsx` — إضافة AuthProvider

---

### ✅ المرحلة 2 — ربط صفحات الـ Auth (مكتملة)

#### 2.1 — Login (Doctor/Admin) → `/` ✅
- [x] إضافة `useState` لـ: `loading`, `error`
- [x] في `handleSubmit`: استدعاء `login({ email, password })`
- [x] عند النجاح: حفظ الـ token بـ `saveAuth(token, user)` → navigate لـ `/home`
- [x] عرض رسالة الخطأ تحت الفورم
- [x] إضافة حالة loading على زرار Login
- [x] ربط "Forget Password?" بـ navigate('/ForgetPassword')

#### 2.2 — LoginPatient → `/Login` ✅
- [x] نفس خطوات 2.1 بالضبط

#### 2.3 — SignUpPatient → `/Patient` ✅
- [x] ربط كل الـ inputs بـ useState (firstName, lastName, email, gender, nationalId, birthDate, phone, bloodType, address)
- [x] استدعاء `register({ ...data, role: 'Patient', patientInfo: { phone, dateOfBirth, gender, nationalId, address } })`
- [x] بعد النجاح: navigate('/checkEmail')
- [x] عرض رسائل الخطأ + validation محلي

#### 2.4 — SignUpDoctor → `/Doctor` ✅
- [x] ربط الـ inputs بـ useState
- [x] استدعاء `register({ ...data, role: 'Doctor' })`
- [x] بعد النجاح: navigate('/checkEmail')

#### 2.5 — ForgetPassword → `/ForgetPassword` ✅
- [x] ربط الـ email input بـ useState
- [x] استدعاء `forgotPassword({ email })`
- [x] بعد النجاح: navigate('/checkEmail') مع رسالة نجاح
- [x] ربط زرار "Back To Login" بـ navigate('/')

#### 2.6 — NewPassword → `/NewPassword` ✅
- [x] قراءة الـ `token` من `useSearchParams()` (URL query)
- [x] إضافة state لـ: newPassword, confirmPassword
- [x] التحقق من تطابق الكلمتين
- [x] استدعاء `resetPassword({ token, newPassword })`
- [x] بعد النجاح: navigate('/')

#### 2.7 — Verify → `/verify` ✅
- [x] قراءة الـ `token` من URL — auto-verify لو token في URL
- [x] استدعاء `verifyEmail(token)` تلقائياً أو عند الضغط على Verify
- [x] دعم OTP input (6 أرقام) كبديل
- [x] عرض نجاح/فشل وتوجيه المستخدم

---

### ✅ المرحلة 3 — ربط بيانات الأطباء والمواعيد (مكتملة)

#### 3.1 — Doctors Page → `/Doctors` ✅
**الملف:** `src/Component/Doctors/Doctors.jsx`
- [x] إنشاء `src/api/doctorService.js`
- [x] استدعاء `GET /api/doctors` وعرض النتائج مع بحث وباجينيشن

#### 3.2 — DoctorsProfile → `/DoctorsProfile` ✅
**الملف:** `src/Component/DoctorApppoint/DoctorsProfile.jsx`
- [x] استدعاء `GET /api/doctors/{id}` بناءً على id من الـ URL
- [x] عرض الجدول والمؤهلات + حجز موعد مباشر

#### 3.3 — Appointments → `/Appointement` ✅
**الملف:** `src/Component/Appointement/Appointement.jsx`
- [x] إنشاء `src/api/appointmentService.js`
- [x] جلب الأوقات المتاحة بـ `GET /api/Appointments/available-slots`
- [x] إرسال `POST /api/Appointments` عند الحجز

#### 3.4 — FavoriteDoctors → `/FavoriteDoctors` ✅
**الملف:** `src/Component/DoctorApppoint/FavoriteDoctors.jsx`
- [x] ربط الصفحة بـ API وعرض الأطباء ديناميكياً

#### 3.5 — SignUp → `/SignUp` ✅
**الملف:** `src/Component/SignUp/SignUp.jsx`
- [x] ربط زرار Patient بـ `/Patient` و Doctor بـ `/Doctor`

---

### ✅ المرحلة 4 — الحماية والـ Protected Routes (مكتملة)

- [x] إنشاء `ProtectedRoute` component
- [x] تطبيقه على المسارات التي تحتاج تسجيل دخول (home, doctors, appointments, profile)
- [x] التحقق من وجود token قبل الدخول
- [x] تحميل الـ user تلقائياً عبر AuthContext

---

## 🔑 ملاحظات تقنية مهمة

1. **ngrok header:** كل request لازم يبعت `ngrok-skip-browser-warning: true` — **موجود في config.js**
2. **Token:** الـ backend يرجع الـ token في الـ response body (مش في headers) — نحتاج نعرف الـ field name بعد أول login ناجح
3. **RegisterDto للـ Patient:** يحتوي على `patientInfo` object بداخله address — لازم nested object
4. **nationalId:** لازم يكون بالظبط 14 رقم
5. **phone:** بين 11 و 15 حرف
6. **password:** minimum 8 characters
7. **role values:** "Patient" أو "Doctor" بالضبط (capital P و D)

---

## 📁 Structure الملفات الجديدة

```
src/
├── api/
│   ├── config.js              ✅ تم
│   ├── authService.js         ✅ تم
│   ├── doctorService.js       ✅ تم
│   └── appointmentService.js  ✅ تم
├── context/
│   └── AuthContext.jsx        ✅ تم
├── Component/
│   ├── ProtectedRoute.jsx     ✅ تم — حماية المسارات
│   ├── Login/Login.jsx              ✅ مربوط
│   ├── LoginPatient/LoginPatient.jsx ✅ مربوط
│   ├── SignUpPatient/SignUpPatient.jsx ✅ مربوط
│   ├── SignUpDoctor/SignUpDoctor.jsx   ✅ مربوط
│   ├── SignUp/SignUp.jsx             ✅ مربوط
│   ├── ForgetPassword/ForgetPassword.jsx ✅ مربوط
│   ├── NewPassword/NewPassword.jsx   ✅ مربوط
│   ├── Verify/Verify.jsx             ✅ مربوط
│   ├── Doctors/Doctors.jsx           ✅ مربوط + بحث + باجينيشن
│   ├── DoctorApppoint/DoctorsProfile.jsx  ✅ مربوط + حجز
│   ├── DoctorApppoint/FavoriteDoctors.jsx ✅ مربوط
│   └── Appointement/Appointement.jsx  ✅ مربوط + حجز موعد
```

---

## 🔄 الخطوة الأولى لو رجعنا تاني

1. افتح هذا الملف (`plan.md`) واقرأ الـ checklist
2. ابدأ من أول item فاضل ⏳
3. الملفات المنشأة بالفعل في `src/api/` و `src/context/` — لا تعيد إنشاءها

---

*آخر تحديث: 2026-06-05 | ✅ كل المراحل مكتملة — Auth + Doctors + Appointments + Protected Routes*
