import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import location from '../../assets/Icons/loc-blue.svg';
import browser from '../../assets/Icons/browser-icon.svg';
import { getDoctorById, getDoctorSchedules, getDoctorQualifications } from '../../api/doctorService';
import { getAvailableSlots, createAppointment } from '../../api/appointmentService';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../Avatar/Avatar';
import ReviewsSection from '../Reviews/ReviewsSection';

function getErrorMessage(err) {
  const d = err?.response?.data;
  if (!d) return err?.message || 'Could not book the appointment.';
  if (typeof d === 'string') return d;
  if (Array.isArray(d.errors) && d.errors.length) return d.errors[0];
  if (Array.isArray(d.Errors) && d.Errors.length) {
    const e = d.Errors[0];
    return Array.isArray(e.value) ? e.value[0] : e.value;
  }
  return d.detail || d.message || d.title || 'Could not book the appointment.';
}

export default function DoctorsProfile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  // Accept both ?id= and ?doctorId= for compatibility with the rest of the app
  const doctorId = searchParams.get('doctorId') || searchParams.get('id');

  const [doc, setDoc] = useState(null);
  const [schedules, setSchedules] = useState([]);
  const [qualifications, setQuals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [bookingDate, setBookingDate] = useState('');
  const [availableSlots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [reason, setReason] = useState('');
  const [apptType, setApptType] = useState('InPerson');
  const [bookLoading, setBookLoading] = useState(false);
  const [bookError, setBookError] = useState('');
  const [bookSuccess, setBookSuccess] = useState('');
  const [slotsLoading, setSlotsLoading] = useState(false);

  useEffect(() => {
    if (!doctorId) {
      setError('No doctor ID provided.');
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const docData = await getDoctorById(doctorId);
        setDoc(docData);
        // Schedules return 403 to patients — silently ignore
        getDoctorSchedules(doctorId).then((s) => {
          setSchedules(Array.isArray(s) ? s : s?.data || []);
        }).catch(() => {});
        // Qualifications may return 405 — silently ignore
        getDoctorQualifications(doctorId).then((q) => {
          setQuals(Array.isArray(q) ? q : q?.data || []);
        }).catch(() => {});
      } catch {
        setError('Could not load doctor. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [doctorId]);

  const handleDateChange = async (date) => {
    setBookingDate(date);
    setSelectedSlot('');
    setSlots([]);
    if (!date) return;
    setSlotsLoading(true);
    try {
      const data = await getAvailableSlots(doctorId, date);
      setSlots(Array.isArray(data) ? data : data?.slots || []);
    } catch {
      setSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setBookError('');
    setBookSuccess('');
    if (!selectedSlot) { setBookError('Please choose an available time.'); return; }
    if (!reason.trim()) { setBookError('Please describe the reason for your visit.'); return; }

    const patientId = user?.patientId || user?.id;
    if (!patientId) {
      setBookError('You must be logged in as a patient to book.');
      return;
    }

    setBookLoading(true);
    try {
      const slotTime = selectedSlot.length === 5 ? `${selectedSlot}:00` : selectedSlot;
      const dateIso = `${bookingDate}T${slotTime}`;
      await createAppointment({
        patientId: String(patientId),
        doctorId: Number(doctorId),
        date: dateIso,
        reasonForVisit: reason,
        notes: apptType !== 'InPerson' ? `Type: ${apptType}` : '',
      });
      setBookSuccess('Appointment booked successfully! View it in My Appointments.');
      setBookingDate('');
      setSelectedSlot('');
      setReason('');
      setSlots([]);
    } catch (err) {
      setBookError(getErrorMessage(err));
    } finally {
      setBookLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64" data-testid="loading">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900" />
      </div>
    );
  }

  if (error || !doc) {
    return (
      <div className="text-center mt-20 p-6" data-testid="error">
        <p className="text-red-500 font-serif text-xl mb-4">{error || 'Doctor not found.'}</p>
        <button
          onClick={() => navigate('/Doctors')}
          className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
        >
          Back to doctors
        </button>
      </div>
    );
  }

  const fullName = doc.fullName || `${doc.firstName} ${doc.lastName}`;
  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="parent bg-gray-100 rounded-xl flex flex-col lg:flex-row gap-6 p-6 m-4" data-testid="doctor-profile">
      {/* Left — doctor info */}
      <div className="left flex-1">
        <div className="content flex flex-col sm:flex-row items-start gap-6">
          <Avatar name={fullName} src={doc.pictureUrl} size="2xl" />
          <div>
            <h1 className="text-4xl font-semibold font-serif mb-2">Dr. {fullName}</h1>
            <p className="text-gray-700 font-semibold font-serif mb-2">
              {doc.specialization || 'General'}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 font-serif">
              {doc.departmentName && (
                <div className="flex items-center gap-1">
                  <img src={location} alt="loc" className="w-4 h-4" />
                  <span>{doc.departmentName}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <img src={browser} alt="lang" className="w-4 h-4" />
                <span>Arabic, English</span>
              </div>
            </div>
            {doc.yearsOfExperience ? (
              <p className="mt-2 text-gray-500 font-serif text-sm">
                Experience: {doc.yearsOfExperience} years
              </p>
            ) : null}
            {doc.consultationFee ? (
              <p className="text-blue-600 font-semibold font-serif mt-1">
                Consultation: {doc.consultationFee} EGP
              </p>
            ) : null}
          </div>
        </div>

        <ReviewsSection doctorId={doctorId} doctorName={fullName} />

        {doc.bio && (
          <div className="bg-white rounded-xl border shadow-lg border-gray-200 mt-6 p-6">
            <h2 className="text-xl font-bold font-serif mb-3">About</h2>
            <p className="text-gray-600 font-serif">{doc.bio}</p>
          </div>
        )}

        {qualifications.length > 0 && (
          <div className="bg-white rounded-xl border shadow-lg border-gray-200 mt-6 p-6">
            <h2 className="text-xl font-bold font-serif mb-3">Qualifications</h2>
            <ul className="space-y-2">
              {qualifications.map((q, i) => (
                <li key={i} className="font-serif text-gray-700">
                  🎓 {q.degree} — {q.institution} ({q.country}, {q.yearAwarded})
                </li>
              ))}
            </ul>
          </div>
        )}

        {schedules.length > 0 && (
          <div className="bg-white rounded-xl border shadow-lg border-gray-200 mt-6 p-6">
            <h2 className="text-xl font-bold font-serif mb-3">Available Schedule</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {schedules.map((s, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 font-serif text-sm text-gray-700 bg-blue-50 rounded-lg p-2"
                >
                  <span className="font-bold text-blue-800">{s.dayOfWeek}</span>
                  <span>{s.startTime} – {s.endTime}</span>
                  {s.isAvailable && <span className="ml-auto text-green-500 text-xs">Available</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right — Booking Form */}
      <div className="right w-full lg:w-96">
        <div className="bg-white rounded-xl border shadow-lg border-gray-200 p-6 lg:sticky lg:top-6">
          <h2 className="text-2xl font-bold font-serif mb-5 text-blue-900">Book Appointment</h2>

          {bookSuccess && (
            <div
              className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-xl text-sm font-serif mb-4"
              data-testid="book-success"
            >
              {bookSuccess}
            </div>
          )}
          {bookError && (
            <div
              className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif mb-4"
              data-testid="book-error"
            >
              {bookError}
            </div>
          )}

          <form onSubmit={handleBook} className="flex flex-col gap-4">
            <div>
              <label className="block mb-1 font-semibold font-serif text-sm">Type</label>
              <select
                value={apptType}
                onChange={(e) => setApptType(e.target.value)}
                className="w-full border rounded-xl p-2 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="InPerson">In Person</option>
                <option value="Video">Video</option>
                <option value="Phone">Phone</option>
              </select>
            </div>

            <div>
              <label className="block mb-1 font-semibold font-serif text-sm">Date</label>
              <input
                type="date"
                value={bookingDate}
                min={minDate}
                onChange={(e) => handleDateChange(e.target.value)}
                data-testid="appt-date"
                className="w-full border rounded-xl p-2 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {bookingDate && (
              <div>
                <label className="block mb-1 font-semibold font-serif text-sm">Available Time</label>
                {slotsLoading ? (
                  <p className="text-gray-400 text-sm font-serif">Loading slots…</p>
                ) : availableSlots.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto" data-testid="slots-list">
                    {availableSlots.map((slot, i) => {
                      const slotTime = slot.startTime || slot.time || slot;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedSlot(slotTime)}
                          data-testid="slot"
                          className={`p-2 rounded-xl text-sm font-serif border-2 transition ${
                            selectedSlot === slotTime
                              ? 'bg-blue-900 text-white border-blue-900'
                              : 'border-gray-300 hover:border-blue-500'
                          }`}
                        >
                          {slotTime}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm font-serif">No available slots for this date.</p>
                )}
              </div>
            )}

            <div>
              <label className="block mb-1 font-semibold font-serif text-sm">Reason for Visit</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                data-testid="appt-reason"
                placeholder="Describe your symptoms or reason…"
                rows={3}
                className="w-full border rounded-xl p-2 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={bookLoading}
              data-testid="book-submit"
              className="w-full bg-blue-900 text-white font-bold font-serif py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {bookLoading ? 'Booking…' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
