import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import ratingW from '../../assets/Icons/ratingwhite.svg';
import capsola from '../../assets/Icons/capsola.svg';
import virus from '../../assets/Icons/bi_virus.svg';
import { forgotPassword } from '../../api/authService';

export default function ForgetPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await forgotPassword({ email });
      setSuccess(true);
      setTimeout(() => navigate("/Login"), 2000);
    } catch (err) {
      const serverError = err?.response?.data;
      let msg = "If an account exists with that email, a reset link has been sent.";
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

          <h1 className="text-3xl font-bold font-serif text-center">Forget Password</h1>

          <div className="text-center">
            <p className="font-semibold font-serif">Enter your email address to reset your</p>
            <p className="font-semibold font-serif">password</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-xl text-sm font-serif">
              Reset link sent! Check your email inbox.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="email" className="block mb-1 font-semibold font-serif">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                required
                disabled={loading || success}
                className="w-full px-3 py-2.5 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
              />
            </div>

            <div className="btns flex gap-2 mt-3">
              <button
                type="submit"
                disabled={loading || success}
                className="bg-blue-950 p-2 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-white font-bold disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {loading ? "Sending..." : "Send Link"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="bg-white p-2 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-blue-950 border-2 border-blue-950 font-bold hover:bg-gray-50 transition"
              >
                Back To Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
