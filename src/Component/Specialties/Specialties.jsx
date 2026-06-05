import React from 'react';
import { useNavigate } from 'react-router-dom';
import heart from '../../assets/Icons/heart.svg';
import brain from '../../assets/Icons/brain.svg';
import pulm from '../../assets/Icons/plum.svg';
import eyes from '../../assets/Icons/eye.svg';
import dig from '../../assets/Icons/digestion.svg';
import blood from '../../assets/Icons/blood-bag.svg';
import med from '../../assets/Icons/medical-instrument-scalpel.svg';
import rhe from '../../assets/Icons/Rheumatology.svg';
import hands from '../../assets/Icons/solid_hands-holding-child.svg';
import nose from '../../assets/Icons/nose.svg';

const SPECIALTIES = [
  { name: 'Cardiology', icon: heart, query: 'Cardiologist' },
  { name: 'Neurology', icon: brain, query: 'Neurologist' },
  { name: 'Pulmonology', icon: pulm, query: 'Pulmonology' },
  { name: 'Ophthalmology', icon: eyes, query: 'Ophthalmology' },
  { name: 'Gastroenterology', icon: dig, query: 'Gastroenterology' },
  { name: 'Endocrinology', icon: blood, query: 'Endocrinology' },
  { name: 'General Surgery', icon: med, query: 'Surgery' },
  { name: 'Orthopedic', icon: rhe, query: 'Orthopedic' },
  { name: 'Pediatric', icon: hands, query: 'Pediatric' },
  { name: 'ENT', icon: nose, query: 'ENT' },
];

function SpecialtyCircle({ name, icon, query, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(query)}
      data-testid={`specialty-${query}`}
      className="flex flex-col items-center group focus:outline-none"
    >
      <div className="w-40 h-40 bg-blue-950 rounded-full flex items-center justify-center group-hover:bg-blue-800 transition">
        <img src={icon} alt={name} className="w-32 h-32 object-contain" />
      </div>
      <span className="mt-3 font-semibold font-serif text-lg group-hover:text-blue-700">{name}</span>
    </button>
  );
}

export default function Specialties() {
  const navigate = useNavigate();

  const handleClick = (query) => {
    navigate(`/Doctors?specialization=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-7">Always Caring</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">
        Our Specialties
      </h1>

      <div className="firsCards flex gap-10 flex-wrap justify-center" data-testid="specialties-row-1">
        {SPECIALTIES.slice(0, 4).map((s) => (
          <SpecialtyCircle key={s.name} {...s} onClick={handleClick} />
        ))}
      </div>

      <div className="secondCards flex gap-10 flex-wrap justify-center mt-3" data-testid="specialties-row-2">
        {SPECIALTIES.slice(4, 8).map((s) => (
          <SpecialtyCircle key={s.name} {...s} onClick={handleClick} />
        ))}
      </div>

      <div className="secondCards flex gap-10 flex-wrap justify-center mt-3 pb-8" data-testid="specialties-row-3">
        {SPECIALTIES.slice(8).map((s) => (
          <SpecialtyCircle key={s.name} {...s} onClick={handleClick} />
        ))}
      </div>
    </>
  );
}
