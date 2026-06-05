import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDoctorsBySpecialization } from '../../api/doctorService';
import DoctorCard from '../Doctors/DoctorCard';

function DoctorCardSkeleton() {
  return (
    <div className="bg-white shadow-md rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-56 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-8 bg-gray-200 rounded mt-3" />
      </div>
    </div>
  );
}

export default function DepartmentPage({
  title,
  description,
  heroImage,
  icon,
  specialization,
  paragraphs = [],
}) {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getDoctorsBySpecialization(specialization, 20);
        if (!cancelled) {
          setDoctors(data.data || []);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError('Could not load doctors. Please try again later.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [specialization]);

  return (
    <>
      {/* Hero */}
      {heroImage && (
        <div className="w-full h-72 overflow-hidden flex items-center justify-center">
          <img src={heroImage} alt={title} className="w-full h-full object-cover p-10" />
        </div>
      )}

      <div className="w-5/6 m-auto my-10">
        <div className="h-1 bg-blue-950 w-full" />
      </div>

      <div className="w-5/6 m-auto mb-10">
        <div className="content mt-10">
          <div className="head flex gap-3 items-center">
            {icon && <img src={icon} alt={title} className="w-12 h-12" />}
            <h1 className="text-blue-950 font-semibold font-serif text-5xl">{title}</h1>
          </div>

          <div className="paragraph text-left mt-6 space-y-2">
            {(paragraphs.length ? paragraphs : [description]).filter(Boolean).map((p, i) => (
              <p key={i} className="font-serif font-semibold text-xl">
                {p}
              </p>
            ))}
          </div>

          <div className="btn text-left mt-5">
            <button
              onClick={() => navigate(`/Appointement?specialization=${encodeURIComponent(specialization)}`)}
              className="mb-3 cursor-pointer mt-5 bg-blue-950 w-52 rounded-xl text-white text-lg font-semibold font-serif px-4 py-2.5 hover:bg-blue-800"
            >
              Book Appointment
            </button>
          </div>
          <div className="bg-blue-950 w-full h-1 mt-10" />
        </div>
      </div>

      {/* Doctors */}
      <h2 className="text-blue-900 font-semibold font-serif w-full text-center rounded-md text-4xl mb-8">
        Department Doctors
      </h2>

      {error && (
        <p className="text-center text-red-600 my-4" data-testid="doctors-error">{error}</p>
      )}

      <div
        className="w-5/6 m-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-10"
        data-testid="department-doctors"
      >
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <DoctorCardSkeleton key={i} />)
          : doctors.length === 0
          ? [
              <div key="empty" className="col-span-full text-center text-gray-500 py-8">
                No doctors found for this department yet.
              </div>,
            ]
          : doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
      </div>
    </>
  );
}
