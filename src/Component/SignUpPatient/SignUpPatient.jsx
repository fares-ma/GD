import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import rating from '../../assets/Icons/rating.svg';
import womendoc from '../../assets/Images/logindoc.svg';
import eye from "../../assets/Icons/eye (1).svg";
import { register, verifyEmail } from '../../api/authService';

export default function SignUpPatient() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Personal Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [gender, setGender]       = useState("Male");
  const [nationalId, setNationalId] = useState("");

  // Birth Date
  const [birthDay, setBirthDay]     = useState("");
  const [birthMonth, setBirthMonth] = useState("");
  const [birthYear, setBirthYear]   = useState("");

  // Phone
  const [countryCode, setCountryCode] = useState("+20");
  const [phone, setPhone]             = useState("");

  // Blood Type (optional)
  const [bloodType, setBloodType] = useState("");

  // Address
  const [street, setStreet]       = useState("");
  const [city, setCity]           = useState("");
  const [country, setCountry]     = useState("Egypt");
  const [postalCode, setPostalCode] = useState("");

  // Password
  const [password, setPassword]         = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);

  // UI State
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [verificationToken, setVerificationToken] = useState("");

  // Blood type map: display → API value
  const bloodTypeMap = {
    "A+": "APositive", "A-": "ANegative",
    "B+": "BPositive", "B-": "BNegative",
    "O+": "OPositive", "O-": "ONegative",
    "AB+": "ABPositive", "AB-": "ABNegative",
  };

  // Handle token in URL (e.g. from email verification link)
  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      handleVerifyToken(token);
    }
  }, [searchParams]);

  const handleVerifyToken = async (tokenToVerify) => {
    setError("");
    setLoading(true);
    try {
      await verifyEmail(tokenToVerify);
      setVerificationToken("");
      setTimeout(() => navigate("/Login"), 2000);
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.title ||
        err?.response?.data ||
        "Verification failed. The link may have expired.";
      setError(typeof msg === "string" ? msg : "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Password and confirmation do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }
    if (nationalId.length !== 14) {
      setError("National ID must be exactly 14 digits");
      return;
    }

    const fullPhone = countryCode + phone;
    if (fullPhone.length < 11 || fullPhone.length > 15) {
      setError("Phone number must be between 11 and 15 characters");
      return;
    }

    if (!birthDay || !birthMonth || !birthYear) {
      setError("Please select a complete date of birth");
      return;
    }
    const dateOfBirth = new Date(
      parseInt(birthYear),
      parseInt(birthMonth) - 1,
      parseInt(birthDay)
    ).toISOString();

    const payload = {
      firstName,
      lastName,
      email,
      password,
      role: "Patient",
      patientInfo: {
        phone: fullPhone,
        dateOfBirth,
        gender,
        nationalId,
        address: { street, city, country, postalCode },
      },
    };

    if (bloodType && bloodTypeMap[bloodType]) {
      payload.patientInfo.bloodType = bloodTypeMap[bloodType];
    }

    setLoading(true);
    try {
      const data = await register(payload);
      setRegisteredEmail(email);
      // If backend returns a verification token, allow direct verify for testing
      if (data?.emailVerificationToken) {
        setVerificationToken(data.emailVerificationToken);
      }
    } catch (err) {
      const serverError = err?.response?.data;
      let msg = "Registration failed. Please try again.";
      if (typeof serverError === "string") msg = serverError;
      else if (serverError?.detail) msg = serverError.detail;
      else if (serverError?.message) msg = serverError.message;
      else if (serverError?.title) msg = serverError.title;
      else if (serverError?.errors) {
        const errValues = Object.values(serverError.errors).flat();
        msg = errValues.join(" | ");
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  // Success view after registration
  if (registeredEmail) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-200">
        <div className="bg-white w-4/5 max-w-2xl rounded-2xl p-10 shadow-lg text-center">
          <div className="text-6xl mb-4">📧</div>
          <h1 className="text-3xl font-bold text-blue-950 mb-3 font-serif">
            Check your email
          </h1>
          <p className="text-gray-700 font-serif text-lg mb-2">
            We've sent a verification link to
          </p>
          <p className="text-blue-700 font-bold font-serif text-xl mb-6">
            {registeredEmail}
          </p>
          <p className="text-gray-600 font-serif mb-6">
            Click the link in the email to activate your account. The link will expire in 24 hours.
          </p>

          {verificationToken && (
            <div className="bg-blue-50 border border-blue-300 rounded-xl p-4 mb-4 text-left">
              <p className="text-sm font-semibold text-blue-900 mb-2">
                Development mode — auto-verify:
              </p>
              <button
                onClick={() => handleVerifyToken(verificationToken)}
                disabled={loading}
                className="bg-blue-950 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-800 transition disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify email now"}
              </button>
            </div>
          )}

          <button
            onClick={() => navigate("/Login")}
            className="text-blue-950 font-bold font-serif mt-4 hover:underline"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200 py-10">
      <div className="biglogin bg-white w-4/5 max-w-5xl rounded-2xl p-8 flex shadow-lg">

        <div className="left flex-1 flex items-center justify-center">
          <img src={womendoc} alt="womendoc" className="w-11/12 h-full" />
        </div>

        <div className="right flex-1 flex flex-col gap-4 justify-center">
          <div className="flex text-4xl font-bold text-blue-950 mb-4 justify-center">
            <img src={rating} alt="rating" className="me-3 w-10" />
            Healing
          </div>

          <h1 className="text-3xl font-bold font-serif text-center">Sign Up As</h1>

          <div className="btns flex gap-2">
            <button
              type="button"
              className="bg-blue-950 p-3 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-white font-bold"
            >
              Patient
            </button>
            <button
              type="button"
              onClick={() => navigate("/Doctor")}
              className="bg-white p-3 rounded-lg font-serif w-1/2 text-xl cursor-pointer text-blue-950 border-2 border-blue-950 font-bold"
            >
              Doctor
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl text-sm font-serif">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="flex gap-4">
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name"
                  required
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter your last name"
                  required
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Date of Birth</label>
                <div className="flex gap-2">
                  <select value={birthDay} onChange={(e) => setBirthDay(e.target.value)} required className="border rounded-lg p-2 w-1/3">
                    <option value="">Day</option>
                    {[...Array(31)].map((_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                  </select>
                  <select value={birthMonth} onChange={(e) => setBirthMonth(e.target.value)} required className="border rounded-lg p-2 w-1/3">
                    <option value="">Month</option>
                    {[...Array(12)].map((_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                  </select>
                  <select value={birthYear} onChange={(e) => setBirthYear(e.target.value)} required className="border rounded-lg p-2 w-1/3">
                    <option value="">Year</option>
                    {[...Array(80)].map((_, i) => <option key={2006 - i}>{2006 - i}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="flex flex-col w-1/2">
                <label className="mb-2 font-medium">Gender</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setGender("Male")}
                    className={`w-1/2 border rounded-lg p-2 transition ${gender === "Male" ? "bg-blue-950 text-white" : "bg-white text-black"}`}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("Female")}
                    className={`w-1/2 border rounded-lg p-2 transition ${gender === "Female" ? "bg-blue-950 text-white" : "bg-white text-black"}`}
                  >
                    Female
                  </button>
                </div>
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">National ID (14 digits)</label>
                <input
                  type="text"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value.replace(/\D/g, "").slice(0, 14))}
                  placeholder="14-digit national ID"
                  required
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Phone Number</label>
                <div className="flex">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="border rounded-l-lg p-2 bg-gray-50"
                  >
                    <option value="+20">EG +20</option>
                    <option value="+966">SA +966</option>
                    <option value="+971">AE +971</option>
                    <option value="+1">US +1</option>
                    <option value="+44">UK +44</option>
                  </select>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="Phone number"
                    required
                    className="border border-l-0 rounded-r-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Blood Type (optional)</label>
                <select
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value)}
                  className="border rounded-lg p-2"
                >
                  <option value="">Select blood type</option>
                  {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(bt => (
                    <option key={bt} value={bt}>{bt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Street</label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Street address"
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-2">
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 characters"
                    required
                    className="border rounded-lg p-2 w-full pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <img src={eye} alt="eye" className="w-5" />
                  </span>
                </div>
              </div>
              <div className="flex flex-col w-1/2">
                <label className="mb-1 font-medium">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    required
                    className="border rounded-lg p-2 w-full pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    <img src={eye} alt="eye" className="w-5" />
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer w-full bg-blue-950 text-white font-semibold font-serif py-4 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed mt-2 hover:bg-blue-800"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

            <p className="text-center font-serif text-lg">
              Already have an account?
              <span
                onClick={() => navigate("/Login")}
                className="text-blue-950 font-bold ms-1 hover:underline cursor-pointer"
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
