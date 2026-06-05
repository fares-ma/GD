import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyNextAppointment } from '../../api/patientService';
import { getDoctorById } from '../../api/doctorService';
import { useAuth } from '../../context/AuthContext';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      weekday: 'short',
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

export default function NextAppointmentBanner() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [appt, setAppt] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const next = await getMyNextAppointment();
        if (cancelled) return;
        if (next?.doctorId) {
          try {
            const d = await getDoctorById(next.doctorId);
            if (!cancelled) setDoctor(d);
          } catch {
            /* ignore */
          }
        }
        if (!cancelled) setAppt(next);
      } catch {
        /* ignore */
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  if (!isAuthenticated || loading) return null;
  if (!appt) {
    return (
      <div
        data-testid="no-appointment-banner"
        className="m-auto w-3/4 my-4 p-4 bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl flex items-center justify-between"
      >
        <div>
          <h3 className="font-semibold font-serif text-blue-950">No upcoming appointments</h3>
          <p className="text-sm text-gray-600">Book your first visit with one of our specialists.</p>
        </div>
        <button
          onClick={() => navigate('/Doctors')}
          className="bg-blue-950 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-800"
        >
          Find a doctor
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="next-appointment-banner"
      className="m-auto w-3/4 my-4 p-5 bg-gradient-to-r from-blue-950 to-blue-700 text-white rounded-2xl shadow-lg flex items-center justify-between"
    >
      <div>
        <p className="text-xs uppercase tracking-wide opacity-80">Your next appointment</p>
        <h3 className="font-semibold font-serif text-xl mt-1">
          Dr. {doctor?.fullName || 'Your doctor'}
        </h3>
        <p className="text-sm opacity-90 mt-0.5">{appt.reasonForVisit || 'Consultation'}</p>
        <p className="text-sm opacity-90 mt-1">📅 {formatDate(appt.date || appt.appointmentDate)}</p>
      </div>
      <button
        onClick={() => navigate('/Appointement')}
        className="bg-white text-blue-950 px-4 py-2 rounded-xl font-semibold hover:bg-blue-50"
      >
        View
      </button>
    </div>
  );
}
