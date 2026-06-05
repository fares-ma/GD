import React from 'react';

export default function Loading({ label = 'Loading…' }) {
  return (
    <div
      className="flex flex-col justify-center items-center min-h-40 gap-3 text-gray-500"
      data-testid="loading"
      role="status"
      aria-live="polite"
    >
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900" />
      <p className="font-semibold font-serif">{label}</p>
    </div>
  );
}
