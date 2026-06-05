import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getDoctorById, getDoctorsBySpecialization } from '../../api/doctorService';
import { getAvailableSlots, createAppointment } from '../../api/appointmentService';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../Avatar/Avatar';

function getErrorMessage(err) {
  const d = err?.response?.data;
  if (!d) return err?.message || 'Could not book the appointment. Please try again.';
  if (typeof d === 'string') return d;
  if (Array.isArray(d.errors) && d.errors.length) return d.errors[0];
  if (Array.isArray(d.Errors) && d.Errors.length) {
    const e = d.Errors[0];
    return Array.isArray(e.value) ? e.value[0] : e.value;
  }
  return d.detail || d.message || d.title || 'Could not book the appointment.';
}

export default function Appointement() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get('doctorId');
  const specFromUrl = searchParams.get('specialization');

  const [doc, setDoc] = useState(null);
  const [doctors, setDoctors] = useState([]);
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
    if (doctorId) {
      getDoctorById(doctorId)
        .then((data) => { setDoc(data); setLoading(false); })
        .catch(() => { setError('Could not load doctor. Please try again.'); setLoading(false); });
    } else if (specFromUrl) {
      // Show list of doctors for the requested specialization
      getDoctorsBySpecialization(specFromUrl, 20)
        .then((data) => {
          setDoctors(data?.data || []);
          setLoading(false);
        })
        .catch(() => { setError('Could not load doctors.'); setLoading(false); });
    } else {
      setError('No doctor selected. Choose one from the doctors list.');
      setLoading(false);
    }
  }, [doctorId, specFromUrl]);

  const handleDateChange = async (date) => {
    setBookingDate(date);
    setSelectedSlot('');
    setSlots([]);
    if (!date) return;
    setSlotsLoading(true);
    try {
      const data = await getAvailableSlots(doctorId, date);
      const arr = Array.isArray(data) ? data : data?.slots || [];
      setSlots(arr);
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
      // API expects: { patientId, doctorId, date: ISO timestamp, reasonForVisit, notes }
      const slotTime = selectedSlot.length === 5 ? `${selectedSlot}:00` : selectedSlot;
      const dateIso = `${bookingDate}T${slotTime}`;
      await createAppointment({
        patientId: String(patientId),
        doctorId: Number(doctorId),
        date: dateIso,
        reasonForVisit: reason,
        notes: apptType !== 'InPerson' ? `Type: ${apptType}` : '',
      });
      setBookSuccess('Appointment booked successfully! You can view it in My Appointments.');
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

  // Specialization list view (no specific doctorId)
  if (!doctorId && specFromUrl) {
    return (
      <div className="min-h-screen bg-gray-50 py-10 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-serif font-bold text-blue-900 mb-2">
            {specFromUrl} Doctors
          </h1>
          <p className="text-gray-500 mb-6">Select a doctor to book an appointment.</p>

          {error && <p className="text-red-600" data-testid="error">{error}</p>}

          {doctors.length === 0 ? (
            <p className="text-gray-500">No doctors found for this specialization.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="doctor-list">
              {doctors.map((d) => (
                <button
                  key={d.id}
                  onClick={() => navigate(`/Appointement?doctorId=${d.id}`)}
                  className="text-left border border-gray-200 rounded-2xl p-4 hover:border-blue-500 transition"
                >
                  <p className="font-semibold font-serif text-lg">Dr. {d.fullName}</p>
                  <p className="text-blue-500 text-sm">{d.specialization}</p>
                  <p className="text-gray-500 text-sm">{d.consultationFee} EGP</p>
                </button>
              ))}
            </div>
          )}
        </div>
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
    <div className="min-h-screen bg-gray-50 py-10 px-6" data-testid="appointment-form">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-blue-900 p-6 flex items-center gap-6">
          <Avatar name={fullName} src={doc.pictureUrl} size="xl" />
          <div className="text-white">
            <h1 className="text-3xl font-bold font-serif">Dr. {fullName}</h1>
            <p className="text-blue-200 font-serif mt-1">{doc.specialization || 'General'}</p>
            {doc.consultationFee && (
              <p className="text-blue-200 font-serif text-sm mt-1">
                Consultation: {doc.consultationFee} EGP
              </p>
            )}
          </div>
          <button
            onClick={() => navigate(`/DoctorsProfile?doctorId=${doctorId}`)}
            className="ml-auto bg-white text-blue-900 font-semibold px-4 py-2 rounded-xl hover:bg-blue-50 transition"
          >
            View Profile
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-bold font-serif text-blue-900 mb-6">Book an Appointment</h2>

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

          <form onSubmit={handleBook} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-semibold font-serif text-sm">Appointment Type</label>
              <select
                value={apptType}
                onChange={(e) => setApptType(e.target.value)}
                data-testid="appt-type"
                className="w-full border rounded-xl p-3 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full border rounded-xl p-3 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {bookingDate && (
              <div className="md:col-span-2">
                <label className="block mb-2 font-semibold font-serif text-sm">Available Time</label>
                {slotsLoading ? (
                  <p className="text-gray-400 text-sm font-serif">Loading slots…</p>
                ) : availableSlots.length > 0 ? (
                  <div className="flex flex-wrap gap-3" data-testid="slots-list">
                    {availableSlots.map((slot, i) => {
                      const slotTime = slot.startTime || slot.time || slot;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSelectedSlot(slotTime)}
                          data-testid="slot"
                          className={`px-4 py-2 rounded-xl text-sm font-serif border-2 transition ${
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
                  <p className="text-gray-400 text-sm font-serif">
                    No available slots for this date.
                  </p>
                )}
              </div>
            )}

            <div className="md:col-span-2">
              <label className="block mb-1 font-semibold font-serif text-sm">Reason for Visit</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                data-testid="appt-reason"
                placeholder="Describe your symptoms or reason…"
                rows={4}
                className="w-full border rounded-xl p-3 font-serif focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={bookLoading}
                data-testid="book-submit"
                className="w-full bg-blue-900 text-white font-bold font-serif py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed text-lg"
              >
                {bookLoading ? 'Booking…' : 'Book Appointment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
