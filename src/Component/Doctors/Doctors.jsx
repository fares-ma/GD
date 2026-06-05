import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getDoctors, getDoctorsByDepartment } from '../../api/doctorService';
import DoctorCard from './DoctorCard';
import SpecialtyChips from './SpecialtyChips';

function SkeletonCard() {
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

export default function Doctors() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState(params.get('q') || '');
  const [searchSpec, setSearchSpec] = useState(params.get('specialization') || '');
  const [departmentId, setDepartmentId] = useState(params.get('departmentId') || '');
  const [activeChip, setActiveChip] = useState(params.get('specialization') || null);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 8;

  const fetchDoctors = async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (departmentId) {
        data = await getDoctorsByDepartment(departmentId, 100);
      } else {
        data = await getDoctors({
          pageIndex,
          pageSize,
          name: searchName,
          specialization: searchSpec,
        });
      }
      const list = data?.data || data || [];
      setDoctors(Array.isArray(list) ? list : []);
      setTotalCount(data?.totalCount || list.length);
    } catch (err) {
      setError('Could not load doctors. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex, departmentId]);

  // Sync URL params
  useEffect(() => {
    const next = {};
    if (searchName) next.q = searchName;
    if (searchSpec) next.specialization = searchSpec;
    if (departmentId) next.departmentId = departmentId;
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchName, searchSpec, departmentId]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPageIndex(1);
    fetchDoctors();
  };

  const handleChipChange = (val) => {
    setActiveChip(val);
    setSearchSpec(val || '');
    setPageIndex(1);
    // refetch
    setTimeout(fetchDoctors, 0);
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <>
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-10">
        Trusted Care
      </h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">
        Our Doctors
      </h1>

      <div className="mb-6">
        <SpecialtyChips active={activeChip} onChange={handleChipChange} />
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-wrap gap-3 justify-center mb-8 px-10"
        data-testid="search-form"
      >
        <input
          type="text"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          data-testid="search-name"
          placeholder="Search by name..."
          className="border border-gray-300 rounded-xl px-4 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          value={searchSpec}
          onChange={(e) => setSearchSpec(e.target.value)}
          data-testid="search-spec"
          placeholder="Specialization..."
          className="border border-gray-300 rounded-xl px-4 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          data-testid="search-submit"
          className="bg-blue-900 text-white font-semibold px-6 py-2 rounded-xl hover:bg-blue-700 transition"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="text-center text-red-500 font-serif mb-6" data-testid="doctors-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-8" data-testid="loading">
          {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : doctors.length === 0 && !error ? (
        <p className="text-center text-gray-500 font-serif text-xl mt-10" data-testid="empty-state">
          No doctors found.
        </p>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-8"
          data-testid="doctors-grid"
        >
          {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
        </div>
      )}

      {!loading && !departmentId && totalPages > 1 && (
        <div className="flex justify-center gap-3 my-8" data-testid="pagination">
          <button
            onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
            disabled={pageIndex === 1}
            className="px-4 py-2 border-2 border-blue-900 text-blue-900 rounded-xl font-semibold disabled:opacity-40 hover:bg-blue-50 transition"
          >
            ← Prev
          </button>
          <span className="flex items-center font-semibold text-gray-700">
            Page {pageIndex} / {totalPages}
          </span>
          <button
            onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
            disabled={pageIndex === totalPages}
            className="px-4 py-2 bg-blue-900 text-white rounded-xl font-semibold disabled:opacity-40 hover:bg-blue-700 transition"
          >
            Next →
          </button>
        </div>
      )}
    </>
  );
}
