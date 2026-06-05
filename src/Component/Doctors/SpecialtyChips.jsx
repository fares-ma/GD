import React, { useState } from 'react';

const DEPARTMENTS = [
  { name: 'Cardiology', q: 'Cardiologist' },
  { name: 'Neurology', q: 'Neurologist' },
  { name: 'Pediatrics', q: 'Pediatric' },
  { name: 'Orthopedics', q: 'Orthopedic' },
  { name: 'Emergency', q: 'Emergency' },
];

export default function SpecialtyChips({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Specialty filter">
      <button
        onClick={() => onChange(null)}
        className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
          !active
            ? 'bg-blue-950 text-white border-blue-950'
            : 'bg-white text-blue-950 border-blue-200 hover:border-blue-950'
        }`}
        role="tab"
        aria-selected={!active}
      >
        All
      </button>
      {DEPARTMENTS.map((d) => (
        <button
          key={d.q}
          onClick={() => onChange(d.q)}
          className={`px-4 py-2 rounded-full text-sm font-semibold border transition ${
            active === d.q
              ? 'bg-blue-950 text-white border-blue-950'
              : 'bg-white text-blue-950 border-blue-200 hover:border-blue-950'
          }`}
          role="tab"
          aria-selected={active === d.q}
        >
          {d.name}
        </button>
      ))}
    </div>
  );
}
