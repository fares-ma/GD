import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getMyAppointments } from '../../api/patientService';
import { getDoctorById, getDoctors } from '../../api/doctorService';
import { cancelAppointment } from '../../api/appointmentService';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../Avatar/Avatar';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

function statusColor(status) {
  const s = (status || '').toLowerCase();
  if (s.includes('cancel')) return 'bg-red-100 text-red-700';
  if (s.includes('confirm')) return 'bg-green-100 text-green-700';
  if (s.includes('complet')) return 'bg-blue-100 text-blue-700';
  if (s.includes('pend')) return 'bg-yellow-100 text-yellow-700';
  return 'bg-gray-100 text-gray-700';
}

function AppointmentRow({ appt, doctor, onCancel }) {
  const [cancelling, setCancelling] = useState(false);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    setCancelling(true);
    try {
      await cancelAppointment(appt.id, 'Cancelled by patient');
      onCancel(appt.id);
    } catch (err) {
      alert('Could not cancel: ' + (err.response?.data?.detail || err.message));
    } finally {
      setCancelling(false);
    }
  };

  const isCancelled = (appt.status || '').toLowerCase().includes('cancel');
  const date = appt.date || appt.appointmentDate;
  const isPast = new Date(date) < new Date();

  return (
    <div
      data-testid="appointment-row"
      className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
    >
      <div className="flex items-center gap-3">
        <Avatar
          name={doctor?.fullName || 'Doctor'}
          src={doctor?.pictureUrl}
          size="md"
        />
        <div>
          <p className="font-semibold text-gray-900">Dr. {doctor?.fullName || `Doctor #${appt.doctorId}`}</p>
          <p className="text-sm text-gray-600">{doctor?.specialization || appt.reasonForVisit || 'Consultation'}</p>
          <p className="text-xs text-gray-500 mt-1">📅 {formatDate(date)}</p>
          {appt.notes ? <p className="text-xs text-gray-500 mt-1">📝 {appt.notes}</p> : null}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor(appt.status)}`}>
          {appt.status || (isPast ? 'Completed' : 'Pending')}
        </span>
        {!isCancelled && !isPast && (
          <button
            onClick={handleCancel}
            disabled={cancelling}
            data-testid="cancel-appointment"
            className="px-3 py-1.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-50"
          >
            {cancelling ? 'Cancelling…' : 'Cancel'}
          </button>
        )}
        {doctor && (
          <Link
            to={`/DoctorsProfile?doctorId=${doctor.id}`}
            className="px-3 py-1.5 text-sm bg-blue-950 text-white rounded-lg hover:bg-blue-800"
          >
            View doctor
          </Link>
        )}
      </div>
    </div>
  );
}

export default function MyAppointments() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('upcoming');
  const [appointments, setAppointments] = useState([]);
  const [doctorsMap, setDoctorsMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    (async () => {
      try {
        const list = await getMyAppointments();
        if (cancelled) return;
        setAppointments(Array.isArray(list) ? list : []);
        // Pre-fetch unique doctors
        const ids = Array.from(new Set((list || []).map((a) => a.doctorId).filter(Boolean)));
        const map = {};
        await Promise.all(
          ids.map(async (id) => {
            try {
              const d = await getDoctorById(id);
              map[id] = d;
            } catch {
              /* ignore */
            }
          })
        );
        if (!cancelled) setDoctorsMap(map);
        setError(null);
      } catch (err) {
        if (!cancelled) setError('Could not load appointments.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const onCancel = (id) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Cancelled' } : a))
    );
  };

  const now = new Date();
  const upcoming = appointments
    .filter((a) => new Date(a.date || a.appointmentDate) >= now && !(a.status || '').toLowerCase().includes('cancel'))
    .sort((a, b) => new Date(a.date || a.appointmentDate) - new Date(b.date || b.appointmentDate));
  const past = appointments
    .filter((a) => new Date(a.date || a.appointmentDate) < now && !(a.status || '').toLowerCase().includes('cancel'))
    .sort((a, b) => new Date(b.date || b.appointmentDate) - new Date(a.date || a.appointmentDate));
  const cancelled = appointments.filter((a) => (a.status || '').toLowerCase().includes('cancel'));

  const visible = tab === 'upcoming' ? upcoming : tab === 'past' ? past : cancelled;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-serif font-semibold text-blue-950">My Appointments</h1>
        <button
          onClick={() => navigate('/Doctors')}
          className="bg-blue-950 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-800"
        >
          Book new
        </button>
      </div>

      <div className="flex gap-2 border-b border-gray-200 mb-6" role="tablist">
        {[
          { id: 'upcoming', label: `Upcoming (${upcoming.length})` },
          { id: 'past', label: `Past (${past.length})` },
          { id: 'cancelled', label: `Cancelled (${cancelled.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            data-testid={`tab-${t.id}`}
            role="tab"
            aria-selected={tab === t.id}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition ${
              tab === t.id
                ? 'border-blue-950 text-blue-950'
                : 'border-transparent text-gray-500 hover:text-blue-950'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-8" data-testid="loading">Loading appointments…</p>
      ) : error ? (
        <p className="text-center text-red-600 py-8" data-testid="error">{error}</p>
      ) : visible.length === 0 ? (
        <div className="text-center py-12" data-testid="empty-state">
          <p className="text-gray-500 mb-4">
            {tab === 'upcoming'
              ? 'You have no upcoming appointments.'
              : tab === 'past'
              ? 'No past appointments yet.'
              : 'No cancelled appointments.'}
          </p>
          {tab === 'upcoming' && (
            <button
              onClick={() => navigate('/Doctors')}
              className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
            >
              Find a doctor
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3" data-testid="appointments-list">
          {visible.map((a) => (
            <AppointmentRow
              key={a.id}
              appt={a}
              doctor={doctorsMap[a.doctorId]}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
    </div>
  );
}
