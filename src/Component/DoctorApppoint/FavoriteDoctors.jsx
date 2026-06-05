import React, { useState, useEffect } from 'react';
import { getDoctors } from '../../api/doctorService';
import { getFavoriteIds } from '../../api/favoriteService';
import DoctorCard from '../Doctors/DoctorCard';

function SkeletonCard() {
  return (
    <div className="bg-white shadow-md rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-56 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
      </div>
    </div>
  );
}

export default function FavoriteDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const favIds = getFavoriteIds();
    if (favIds.length === 0) {
      setLoading(false);
      return;
    }
    // Fetch a large page so we can filter client-side
    getDoctors({ pageIndex: 1, pageSize: 100 })
      .then((data) => {
        const list = data?.data || [];
        const filtered = list.filter((d) => favIds.includes(Number(d.id)));
        setDoctors(filtered);
      })
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <h1
        className="text-blue-900 font-semibold font-serif text-4xl mb-2"
        data-testid="page-title"
      >
        Favorite Doctors
      </h1>
      <p className="text-gray-500 mb-6 font-serif">
        Doctors you've marked with a heart will appear here.
      </p>

      {loading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-testid="loading"
        >
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : doctors.length === 0 ? (
        <div
          className="text-center text-gray-500 font-serif text-xl mt-10 p-8 border-2 border-dashed border-gray-200 rounded-2xl"
          data-testid="empty-state"
        >
          <p>You haven't favorited any doctors yet.</p>
          <p className="text-sm mt-2 text-gray-400">
            Click the heart icon on any doctor card to add them here.
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          data-testid="favorites-grid"
        >
          {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      )}
    </div>
  );
}
