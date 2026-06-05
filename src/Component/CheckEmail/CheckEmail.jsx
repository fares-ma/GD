import React from "react";
import { useNavigate } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import ratingW from '../../assets/Icons/ratingwhite.svg';
import capsola from '../../assets/Icons/capsola.svg';
import virus from '../../assets/Icons/bi_virus.svg';

export default function CheckEmail() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg gap-6">

        <div className="left items-center justify-center bg-blue-800 w-1/2 p-40 rounded-l-2xl">
          <img src={ratingW} alt="logo" className="m-auto mt-4 mb-5" />
          <h1 className="text-4xl font-bold text-center text-white font-serif mt-3 mb-5">Healing</h1>
          <div className="icon flex items-center justify-center gap-2 mt-3">
            <img src={capsola} alt="capsola" />
            <img src={virus} alt="capsola" className="mt-10" />
          </div>
        </div>

        <div className="right flex-1 flex flex-col gap-4 justify-center">
          <div className="flex text-4xl font-bold text-blue-950 mb-4 justify-center">
            <img src={rating} alt="rating" className="me-3 w-10" />
            Healing
          </div>

          <h1 className="text-3xl font-bold font-serif text-center">Check your email</h1>

          <div className="text-center">
            <p className="font-semibold font-serif text-xl">
              A password reset link has been sent to
            </p>
            <p className="font-semibold font-serif text-xl">
              your email address
            </p>
          </div>

          <div className="btns flex gap-2 mt-5">
            <button
              onClick={() => navigate("/")}
              className="bg-blue-950 p-2 rounded-lg font-serif w-full text-xl cursor-pointer text-white font-bold hover:bg-blue-800 transition"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
