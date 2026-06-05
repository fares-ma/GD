import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import womendoc from '../../assets/Images/logindoc.svg';
import google from '../../assets/Icons/googleIcons.svg';
import facebook from '../../assets/Icons/logos_facebook.svg';
import { login } from '../../api/authService';
import { useAuth } from '../../context/AuthContext';

export default function LoginPatient() {
  const navigate = useNavigate();
  const { saveAuth } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await login({ email, password });
      const token = data.token || data.accessToken || data.Token;
      if (!token) {
        setError("Your email is not verified yet. Please check your inbox.");
        return;
      }
      saveAuth(token, data.user || data);
      navigate("/home");
    } catch (err) {
      const serverError = err?.response?.data;
      let msg = "Invalid email or password";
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
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg">

        <div className="left flex-1 flex items-center justify-center">
          <img src={womendoc} alt="womendoc" className="w-96" />
        </div>

        <div className="right flex-1 flex flex-col gap-4 justify-center pl-8">
          <div className="flex items-center text-4xl font-bold text-blue-950 mb-4">
            <img src={rating} alt="rating" className="me-3 w-10" />
            Healing
          </div>

          <h1 className="text-3xl font-semibold font-serif">Log in</h1>
          <p className="font-serif text-lg mb-6">
            Enter your information to log in to your account
          </p>

          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif">
              {error}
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
                disabled={loading}
                className="w-full px-3 py-2.5 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-1 font-semibold font-serif">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Your Password"
                required
                disabled={loading}
                className="w-full px-3 py-2.5 border border-gray-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
              />
            </div>

            <p
              onClick={() => navigate("/ForgetPassword")}
              className="text-right text-sm font-serif text-blue-950 hover:underline cursor-pointer"
            >
              Forget Password?
            </p>

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer w-full bg-blue-950 text-white font-semibold font-serif py-2.5 rounded-xl hover:bg-blue-800 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>

            <h1 className="font-bold text-lg text-center">Or Continue With</h1>
            <div className="google flex gap-4 bg-white p-3 border-2 border-gray-400 items-center justify-center rounded-lg cursor-pointer hover:bg-gray-50 transition">
              <img src={google} alt="googleicon" />
              <p className="text-md font-semibold font-serif">Log in With Google</p>
            </div>
            <div className="google flex gap-4 bg-white p-3 border-2 border-gray-400 items-center justify-center rounded-lg cursor-pointer hover:bg-gray-50 transition">
              <img src={facebook} alt="facebook" />
              <p className="text-md font-semibold font-serif">Log in With Facebook</p>
            </div>

            <p className="text-center font-serif text-lg">
              Didn't have an account?
              <span
                onClick={() => navigate("/SignUp")}
                className="text-blue-950 font-bold ms-1 hover:underline cursor-pointer"
              >
                Sign up
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
