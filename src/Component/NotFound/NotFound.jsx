import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-7xl font-bold text-blue-950 font-serif mb-4">404</h1>
      <h2 className="text-2xl font-semibold font-serif text-gray-800 mb-2">Page not found</h2>
      <p className="text-gray-600 mb-6 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-200 text-gray-800 px-5 py-2 rounded-xl font-semibold hover:bg-gray-300"
        >
          Go back
        </button>
        <Link
          to="/home"
          className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
        >
          Go to home
        </Link>
      </div>
    </div>
  );
}
