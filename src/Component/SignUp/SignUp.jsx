
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import womendoc from '../../assets/Images/logindoc.svg';

export default function Login() {
  const navigate = useNavigate();


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    navigate("/home"); 
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg">
        
       
        <div className="left flex-1 flex items-center justify-center">
          <img src={womendoc} alt="womendoc" className="w-96" />
        </div>

       
        <div className="right flex-1 flex flex-col gap-4 justify-center ">
          <div className="flex  text-4xl font-bold text-blue-950 mb-4 justify-center ">
            <img src={rating} alt="rating" className="me-3 w-10 text-right" />
            Healing
          </div>

          <h1 className="text-3xl font-bold font-serif text-center ">Sign Up As</h1>
          <div className="btns flex gap-2 ">
            <button onClick={() => navigate("/Patient")} className="bg-blue-950 p-3 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-white text-bold">Patient</button>
            <button onClick={() => navigate("/Doctor")} className="bg-white p-3 rounded-lg font-serif w-1/2 text-2xl cursor-pointer text-blue-950 border-2 border-blue-950 text-bold">Doctor</button>
          </div>
 
         
        </div>
      </div>
    </div>
  );
}


