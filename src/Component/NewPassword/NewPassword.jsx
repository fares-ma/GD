import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import ratingW from '../../assets/Icons/ratingwhite.svg';
import capsola from '../../assets/Icons/capsola.svg';
import virus from '../../assets/Icons/bi_virus.svg';
import { resetPassword } from '../../api/authService';

export default function NewPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Read token from URL: /NewPassword?token=xxx
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword]           = useState("");
  const [confirmPassword, setConfirmPassword]   = useState("");
  const [loading, setLoading]                   = useState(false);
  const [error, setError]                       = useState("");
  const [success, setSuccess]                   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (!token) {
      setError("Invalid reset link. Please request a new one.");
      return;
    }

    setLoading(true);
    try {
      await resetPassword({ token, newPassword });
      setSuccess(true);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      const serverError = err?.response?.data;
      let msg = "Password reset failed. The link may have expired.";
      if (typeof serverError === "string") msg = serverError;
      else if (serverError?.detail) msg = serverError.detail;
      else if (serverError?.message) msg = serverError.message;
      else if (serverError?.title) msg = serverError.title;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg gap-6">

        <div className="left items-center justify-center bg-blue-800 w-1/2 p-40 rounded-l-2xl">
          <img src={ratingW} alt="logo" className="m-auto mt-4 mb-5" />
          <h1 className="text-4xl font-bold text-center text-white font-serif mt-3 mb-5">Healing</h1>
          <div className="icon flex items-center justify-center gap-2 mt-3">
            <img src={capsola} alt="capsola" />
            <img src={virus} alt="virus" className="mt-10" />
          </div>
        </div>

        <div className="right flex-1 flex flex-col gap-4 justify-center">
          <div className="flex text-4xl font-bold text-blue-950 mb-4 justify-center">
            <img src={rating} alt="rating" className="me-3 w-10" />
            Healing
          </div>

          <h1 className="text-3xl font-bold font-serif text-center">Reset Password</h1>
          <p className="font-semibold font-serif text-xl text-center">
            Create a new password for your account
          </p>

          {!token && (
            <div className="bg-yellow-50 border border-yellow-400 text-yellow-700 px-4 py-3 rounded-xl text-sm font-serif">
              No reset token found. Please use the link from your email.
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-xl text-sm font-serif">
              Password reset successfully! Redirecting to login...
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="newPassword" className="block mb-1 font-semibold font-serif">
                New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
                disabled={loading || success}
                className="w-full px-3 py-2.5 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
              />
            </div>

            <div className="btns flex gap-2 mt-3">
              <button
                type="submit"
                disabled={loading || success || !token}
                className="bg-blue-950 p-2 rounded-lg font-serif w-full text-xl cursor-pointer text-white font-bold disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </div>

            <p
              onClick={() => navigate("/")}
              className="text-center text-sm font-serif text-blue-700 hover:underline cursor-pointer mt-2"
            >
              Back to Login
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
