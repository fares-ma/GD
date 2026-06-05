import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import star from '../../assets/Icons/star.svg';
import heartLove from '../../assets/Icons/heart-love.svg';
import heartFilled from '../../assets/Icons/redheart.svg';
import chat from '../../assets/Icons/ChatText.svg';
import { isFavorite, toggleFavorite } from '../../api/favoriteService';
import { getAverageRating, getReviewCount } from '../../api/reviewService';
import Avatar from '../Avatar/Avatar';

export default function DoctorCard({ doctor, showActions = true }) {
  const navigate = useNavigate();
  const [fav, setFav] = useState(() => isFavorite(doctor.id));

  if (!doctor) return null;

  const {
    id,
    fullName,
    specialization,
    consultationFee,
    yearsOfExperience,
    pictureUrl,
    departmentName,
  } = doctor;

  const avgRating = getAverageRating(id);
  const reviewCount = getReviewCount(id);
  const fee = typeof consultationFee === 'number' ? `${consultationFee} EGP` : '';

  const onToggleFav = (e) => {
    e.stopPropagation();
    setFav(toggleFavorite(id));
  };

  const onDetails = () => navigate(`/DoctorsProfile?doctorId=${id}`);
  const onBook = () => navigate(`/Appointement?doctorId=${id}`);

  return (
    <div
      data-testid="doctor-card"
      className="bg-white shadow-2xl rounded-2xl border border-gray-200 relative overflow-hidden flex flex-col"
    >
      <div className="relative h-56 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
        <Avatar name={fullName} src={pictureUrl} size="2xl" />
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-white rounded-xl px-2 py-1 text-xs font-bold shadow">
          {avgRating !== null ? (
            <>
              <img src={star} alt="star" className="w-3 h-3" />
              {avgRating} ({reviewCount})
            </>
          ) : yearsOfExperience ? (
            <span>{yearsOfExperience}+ yrs</span>
          ) : (
            <span>New</span>
          )}
        </div>
        <button
          onClick={onToggleFav}
          aria-label="Toggle favorite"
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:scale-110 transition"
        >
          <img src={fav ? heartFilled : heartLove} alt="favorite" className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold font-serif text-lg text-gray-900 truncate">Dr. {fullName}</h3>
        <p className="text-blue-500 font-semibold font-serif text-sm mt-1 truncate">
          {specialization}
        </p>
        {departmentName ? (
          <p className="text-gray-500 text-xs mt-0.5 truncate">{departmentName}</p>
        ) : null}
        <p className="font-semibold font-serif text-gray-800 mt-2">{fee}</p>

        {showActions && (
          <div className="mt-4 flex gap-2">
            <button
              onClick={onDetails}
              data-testid="doctor-details"
              className="flex-1 text-blue-900 font-semibold font-serif border-2 border-blue-900 rounded-2xl px-3 py-2 hover:bg-blue-50"
            >
              Details
            </button>
            <button
              onClick={onBook}
              data-testid="doctor-book"
              className="flex-1 text-white font-semibold font-serif bg-blue-900 rounded-2xl px-3 py-2 hover:bg-blue-800"
            >
              Book Now
            </button>
          </div>
        )}

        <button
          aria-label="Chat with doctor"
          className="mt-3 flex items-center justify-center gap-2 border-2 border-gray-200 rounded-2xl py-2 text-gray-600 hover:bg-gray-50"
          onClick={() => alert('Chat is coming soon!')}
        >
          <img src={chat} alt="chat" className="w-4 h-4" />
          <span className="text-sm">Chat</span>
        </button>
      </div>
    </div>
  );
}
