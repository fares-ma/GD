import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import ratingW from '../../assets/Icons/ratingwhite.svg';
import capsola from '../../assets/Icons/capsola.svg';
import virus from '../../assets/Icons/bi_virus.svg';
import { verifyEmail, forgotPassword } from '../../api/authService';

export default function Verify() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // If backend sends token via URL: /verify?token=xxx
  const urlToken = searchParams.get("token") || "";

  const inputsRef = useRef([]);
  const [digits, setDigits] = useState(Array(6).fill(""));
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [success, setSuccess]     = useState(false);
  const [resendMsg, setResendMsg] = useState("");

  // If token comes directly from URL (email link), verify automatically
  useEffect(() => {
    if (urlToken) {
      handleVerifyToken(urlToken);
    }
  }, [urlToken]);

  const handleVerifyToken = async (tokenToVerify) => {
    setError("");
    setLoading(true);
    try {
      await verifyEmail(tokenToVerify);
      setSuccess(true);
      setTimeout(() => navigate("/Login"), 2500);
    } catch (err) {
      const serverError = err?.response?.data;
      let msg = "Verification code is invalid or expired";
      if (typeof serverError === "string") msg = serverError;
      else if (serverError?.detail) msg = serverError.detail;
      else if (serverError?.message) msg = serverError.message;
      else if (serverError?.title) msg = serverError.title;
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value;
    setDigits(newDigits);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleBackspace = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSend = async () => {
    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter the 6-digit code");
      return;
    }
    await handleVerifyToken(code);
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

          <h1 className="text-3xl font-bold font-serif text-center">Verify your email</h1>

          <div className="text-center">
            <p className="font-semibold font-serif text-xl">
              Enter the verification code we sent to your email
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif text-center">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-xl text-sm font-serif text-center">
              Email verified successfully! Redirecting to login...
            </div>
          )}

          {resendMsg && (
            <div className="bg-blue-50 border border-blue-400 text-blue-700 px-4 py-3 rounded-xl text-sm font-serif text-center">
              {resendMsg}
            </div>
          )}

          {/* OTP Inputs — only show if no URL token */}
          {!urlToken && (
            <>
              <div className="flex justify-center gap-3 mt-4">
                {[...Array(6)].map((_, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digits[index]}
                    ref={(el) => (inputsRef.current[index] = el)}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleBackspace(e, index)}
                    disabled={loading || success}
                    className="w-12 h-12 text-center text-xl border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-950 disabled:opacity-60"
                  />
                ))}
              </div>

              <div className="btns flex gap-2 mt-5">
                <button
                  onClick={handleSend}
                  disabled={loading || success}
                  className="bg-blue-950 p-2 rounded-lg font-serif w-full text-xl cursor-pointer text-white font-bold disabled:opacity-60 disabled:cursor-not-allowed transition"
                >
                  {loading ? "Verifying..." : "Verify"}
                </button>
              </div>
            </>
          )}

          {loading && urlToken && (
            <p className="text-center font-serif text-blue-700">جاري التحقق...</p>
          )}

          <span
            onClick={() => navigate("/")}
            className="text-blue-950 font-bold ms-1 hover:underline cursor-pointer font-serif text-center mt-2"
          >
            Back to Login
          </span>
        </div>
      </div>
    </div>
  );
}
