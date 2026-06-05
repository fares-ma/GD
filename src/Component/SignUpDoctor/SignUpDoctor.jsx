import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import womendoc from '../../assets/Images/logindoc.svg';
import capsola from '../../assets/Icons/capsola.svg';
import virus from '../../assets/Icons/bi_virus.svg';

export default function SignUpDoctor() {
  const navigate = useNavigate();
  const [email] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg gap-6">
        
        <div className="left items-center justify-center bg-blue-800 w-1/2 p-20 rounded-l-2xl flex flex-col items-center">
          <img src={womendoc} alt="womendoc" className="w-80 mb-6" />
          <img src={capsola} alt="capsola" className="w-20" />
          <img src={virus} alt="virus" className="w-20 mt-4" />
        </div>

        <div className="right flex-1 flex flex-col gap-4 justify-center">
          <div className="flex text-4xl font-bold text-blue-950 mb-4 justify-center">
            <img src={rating} alt="rating" className="me-3 w-10" />
            Healing
          </div>

          <h1 className="text-3xl font-bold font-serif text-center">Doctor Registration</h1>

          <div className="bg-yellow-50 border border-yellow-400 text-yellow-800 px-6 py-5 rounded-xl text-sm font-serif space-y-2">
            <p className="font-semibold">Self-registration is not available for doctors.</p>
            <p>Doctor accounts must be created by a Hospital Administrator. If you are a doctor, please contact the hospital administration to request an account.</p>
          </div>

          <div className="bg-blue-50 border border-blue-300 px-6 py-4 rounded-xl text-sm font-serif space-y-1">
            <p className="font-semibold text-blue-900">Existing Account? Log in below:</p>
            <p>Email: <span className="font-mono text-blue-800">patient.ready.184313@test.com</span></p>
            <p>Password: <span className="font-mono text-blue-800">Test@1234</span></p>
            <p className="text-xs text-gray-500">(This is a verified Patient account ready for testing)</p>
          </div>

          <div className="btns flex gap-2 mt-5">
            <button
              onClick={() => navigate("/")}
              className="bg-blue-950 p-3 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-white font-bold hover:bg-blue-800 transition"
            >
              Back to Login
            </button>
            <button
              onClick={() => navigate("/Patient")}
              className="bg-white p-3 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-blue-950 border-2 border-blue-950 font-bold hover:bg-gray-50 transition"
            >
              Sign Up as Patient
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
