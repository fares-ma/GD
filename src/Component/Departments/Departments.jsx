import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDepartmentsWithDoctorCount } from '../../api/departmentService';
import view from '../../assets/Icons/eyeview.svg';
import redheart from '../../assets/Icons/redheart.svg';
import bluebrain from '../../assets/Icons/bluebrain.svg';
import orangehand from '../../assets/Icons/orangehand.svg';
import microscope from '../../assets/Icons/microscope.svg';
import frame from '../../assets/Icons/Frame.svg';
import personalgreen from '../../assets/Icons/personalgreen.svg';

const ICON_BY_NAME = {
  Cardiology: redheart,
  Neurology: bluebrain,
  Pediatrics: orangehand,
  'Pediatric': orangehand,
  Orthopedics: frame,
  Emergency: view,
  Oncology: microscope,
  Radiology: personalgreen,
  'Internal Medicine': personalgreen,
  Dermatology: redheart,
};

function getIcon(dept) {
  return ICON_BY_NAME[dept.name] || view;
}

function getLink(dept) {
  if (dept.id) return `/Doctors?departmentId=${dept.id}`;
  return `/Doctors?specialization=${encodeURIComponent(dept.name)}`;
}

export default function Departments() {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getDepartmentsWithDoctorCount();
        if (!cancelled) setDepartments(data || []);
      } catch {
        if (!cancelled) setDepartments([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <h1 className="font-semibold font-serif text-start text-3xl mt-8 ms-5">Departments</h1>

      {loading ? (
        <p className="text-center text-gray-500 py-8" data-testid="loading">Loading departments…</p>
      ) : (
        <div className="cardsdepartment w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 px-4 pb-6" data-testid="departments-list">
          {departments.map((d) => (
            <div key={d.id || d.name} className="bg-gray-100 rounded-2xl p-5 flex flex-col">
              <img src={getIcon(d)} alt={d.name} className="w-14 h-14 mb-3" />
              <h1 className="text-xl font-semibold font-serif">{d.name}</h1>
              <p className="text-gray-500 mt-1 flex-1">{d.description}</p>
              {d.doctorCount > 0 && (
                <p className="text-sm text-blue-600 font-semibold mt-2">{d.doctorCount} doctor{d.doctorCount !== 1 ? 's' : ''}</p>
              )}
              <div className="mt-4">
                <button
                  onClick={() => navigate(getLink(d))}
                  className="inline-flex items-center gap-2 text-white bg-blue-600 p-2 rounded-3xl w-44 justify-center hover:bg-blue-700"
                >
                  <img src={view} alt="view" className="invert w-4 h-4" /> View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
