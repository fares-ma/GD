import React, { useState, useEffect } from 'react';
import {
  getReviewsByDoctor,
  getAverageRating,
  getReviewCount,
  addReview,
  hasPatientReviewed,
} from '../../api/reviewService';
import { useAuth } from '../../context/AuthContext';
import star from '../../assets/Icons/star.svg';

function StarInput({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="focus:outline-none"
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
        >
          <img
            src={star}
            alt=""
            className={`w-6 h-6 ${n <= (hover || value) ? 'opacity-100' : 'opacity-30'}`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review }) {
  const date = new Date(review.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="border border-gray-200 rounded-xl p-4" data-testid="review-card">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center text-xs font-bold">
            {review.patientName?.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase()}
          </div>
          <span className="font-semibold text-sm">{review.patientName}</span>
        </div>
        <span className="text-xs text-gray-400">{date}</span>
      </div>
      <div className="flex items-center gap-1 mb-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <img
            key={n}
            src={star}
            alt=""
            className={`w-4 h-4 ${n <= review.rating ? 'opacity-100' : 'opacity-30'}`}
          />
        ))}
        <span className="text-xs text-gray-500 ml-1">{review.rating}/5</span>
      </div>
      {review.comment && (
        <p className="text-sm text-gray-700 font-serif">{review.comment}</p>
      )}
    </div>
  );
}

export default function ReviewsSection({ doctorId, doctorName }) {
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setReviews(getReviewsByDoctor(doctorId));
  }, [doctorId]);

  const avg = getAverageRating(doctorId);
  const count = getReviewCount(doctorId);
  const patientName = user?.fullName || user?.email?.split('@')[0] || '';
  const alreadyReviewed = isAuthenticated && hasPatientReviewed(doctorId, patientName);

  const visible = showAll ? reviews : reviews.slice(0, 3);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) return;
    addReview({ doctorId, patientName, rating, comment });
    setReviews(getReviewsByDoctor(doctorId));
    setShowForm(false);
    setSubmitted(true);
    setRating(5);
    setComment('');
  };

  return (
    <div className="bg-white rounded-xl border shadow-lg border-gray-200 mt-6 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold font-serif">Reviews</h2>
        <div className="flex items-center gap-2">
          {avg !== null && (
            <>
              <img src={star} alt="star" className="w-5 h-5" />
              <span className="font-bold text-lg">{avg}</span>
              <span className="text-sm text-gray-500">({count} review{count !== 1 ? 's' : ''})</span>
            </>
          )}
          {avg === null && (
            <span className="text-sm text-gray-400">No reviews yet</span>
          )}
        </div>
      </div>

      {submitted && (
        <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-2 rounded-xl text-sm mb-4">
          Your review has been posted!
        </div>
      )}

      {isAuthenticated && !alreadyReviewed && !showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="mb-4 text-sm font-semibold text-blue-900 hover:text-blue-700"
        >
          Write a review
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="border border-gray-200 rounded-xl p-4 mb-4 space-y-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Your rating</label>
            <StarInput value={rating} onChange={setRating} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Comment (optional)</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder="Share your experience with this doctor..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-950 resize-none"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-blue-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800"
            >
              Submit
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {visible.map((r) => (
          <ReviewCard key={r.id} review={r} />
        ))}
      </div>

      {reviews.length > 3 && (
        <button
          onClick={() => setShowAll((v) => !v)}
          className="mt-3 text-sm font-semibold text-blue-900 hover:text-blue-700"
        >
          {showAll ? 'Show less' : `Show all ${reviews.length} reviews`}
        </button>
      )}

      {reviews.length === 0 && !showForm && (
        <p className="text-sm text-gray-400 text-center py-4">
          Be the first to review {doctorName || 'this doctor'}.
        </p>
      )}
    </div>
  );
}
