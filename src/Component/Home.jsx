import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import header from '../assets/Icons/header-section.jpg';
import Doctor from '../assets/Icons/Doctor-photo.jpg';
import rect from '../assets/Icons/Rectangle 52.svg';
import fasla from '../assets/Icons/fasla.svg';
import Doctors from '../assets/Images/DoctorsOperation.svg';
import noto from '../assets/Icons/noto_hospital.svg';
import scope from '../assets/Icons/Stethoscope.svg';
import bone from '../assets/Icons/Bone Broken.svg';
import stream from '../assets/Icons/streamline-kameleon-color_medicine-duo.svg';
import heart from '../assets/Icons/heart.svg';
import brain from '../assets/Icons/brain.svg';
import pulm from '../assets/Icons/plum.svg';
import eyes from '../assets/Icons/eye.svg';
import dig from '../assets/Icons/digestion.svg';
import blood from '../assets/Icons/blood-bag.svg';
import med from '../assets/Icons/medical-instrument-scalpel.svg';
import rhe from '../assets/Icons/Rheumatology.svg';
import hands from '../assets/Icons/solid_hands-holding-child.svg';
import nose from '../assets/Icons/nose.svg';
import news1 from '../assets/Images/news1.jpg';
import eyeblue from '../assets/Icons/eyeblue.svg';
import heartburble from '../assets/Icons/heartburble.svg';
import hour from '../assets/Icons/hour.svg';
import conect from '../assets/Icons/phoneicon.svg';
import loc from '../assets/Icons/locationIcon.svg';
import email from '../assets/Icons/emailicon.svg';
import view from '../assets/Icons/eyeview.svg';
import { getDoctors } from '../api/doctorService';
import DoctorCard from './Doctors/DoctorCard';
import NextAppointmentBanner from './Home/NextAppointmentBanner';
import { useAuth } from '../context/AuthContext';

const SPECIALTIES = [
  { name: 'Cardiology', icon: heart, link: '/Doctors?specialization=Cardiologist' },
  { name: 'Neurology', icon: brain, link: '/Doctors?specialization=Neurologist' },
  { name: 'Pulmonology', icon: pulm, link: '/Doctors' },
  { name: 'Ophthalmology', icon: eyes, link: '/Doctors' },
  { name: 'Gastroenterology', icon: dig, link: '/Doctors' },
  { name: 'Endocrinology', icon: blood, link: '/Doctors' },
  { name: 'General Surgery', icon: med, link: '/Doctors' },
  { name: 'Orthopedic', icon: rhe, link: '/Doctors?specialization=Orthopedic' },
  { name: 'Pediatric', icon: hands, link: '/Doctors?specialization=Pediatric' },
  { name: 'ENT', icon: nose, link: '/Doctors' },
];

const DEPARTMENT_CARDS = [
  { name: 'Cardiology', desc: 'State-of-the-art heart care including diagnostics and interventional procedures.', link: '/Doctors?specialization=Cardiologist' },
  { name: 'Neurology', desc: 'Diagnosis and treatment of brain, spinal cord, and nervous-system disorders.', link: '/Doctors?specialization=Neurologist' },
  { name: 'Pediatrics', desc: 'Comprehensive medical care for infants, children, and adolescents.', link: '/Doctors?specialization=Pediatric' },
  { name: 'Orthopedics', desc: 'Care of bones, joints, ligaments, and the musculoskeletal system.', link: '/Doctors?specialization=Orthopedic' },
  { name: 'Emergency', desc: 'Immediate, round-the-clock care for acute and life-threatening conditions.', link: '/Doctors?specialization=Emergency' },
  { name: 'Radiology', desc: 'Imaging and diagnostic services — X-ray, MRI, CT, and Ultrasound.', link: '/Doctors' },
];

const SERVICES = [
  { icon: noto, title: 'Emergency 24/7', desc: 'Immediate care for urgent cases.' },
  { icon: scope, title: 'Outpatient Clinics', desc: 'Consultations in various specialties.' },
  { icon: bone, title: 'Surgeries', desc: 'General and specialized procedures.' },
  { icon: stream, title: 'Diagnostics', desc: 'Lab tests, X-ray, Ultrasound, MRI.' },
];

const NEWS = [
  { date: 'Monday 05, March 2026', title: 'Introducing Advanced Medical Technology', desc: 'We are proud to introduce the latest medical technologies that enhance diagnosis and treatment across all departments.', views: '4k', loves: '2k' },
  { date: 'Monday 28, February 2026', title: 'Healing Hospital Expands Cardiology Unit', desc: 'Our newly expanded cardiology unit now offers more catheterization labs and 24/7 chest-pain triage.', views: '3k', loves: '1.5k' },
  { date: 'Monday 14, February 2026', title: 'New Pediatric Wing Opens', desc: 'A child-friendly environment with play areas, family lounges, and dedicated pediatric specialists.', views: '5k', loves: '3k' },
  { date: 'Monday 01, February 2026', title: 'Free Health Screening Campaign', desc: 'A month-long free health screening campaign covering blood pressure, glucose, and BMI.', views: '6k', loves: '4k' },
];

function DoctorCardSkeleton() {
  return (
    <div className="bg-white shadow-md rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="h-56 bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="h-3 bg-gray-200 rounded w-1/3" />
        <div className="h-8 bg-gray-200 rounded mt-3" />
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getDoctors({ pageIndex: 1, pageSize: 4 });
        if (!cancelled) {
          setDoctors(data.data || []);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError('Could not load doctors. Please try again.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {/* header section */}
      <div className="header-section w-full h-screen overflow-hidden relative">
        <img src={header} alt="header-photo" className="w-full h-full object-cover" />
        <div className="absolute top-3/5 left-16 transform -translate-y-1/2 flex flex-col p-4 rounded-md">
          <h1 className="text-left text-blue-950 text-4xl md:text-5xl font-semibold font-serif mb-3">
            Welcome to Healing
          </h1>
          <p className="text-left text-blue-950 font-semibold font-serif text-2xl mt-5 mb-6">
            <p>Discover comprehensive healthcare</p>
            <p> powered by advanced technology and 50+</p>
            <p> specialist doctors.</p>
          </p>
          <button
            onClick={() => navigate(isAuthenticated ? '/Doctors' : '/Patient')}
            className="cursor-pointer w-3/4 mt-4 p-4 bg-blue-950 text-white rounded-md text-xl font-serif font-semibold hover:bg-blue-800"
          >
            {isAuthenticated ? 'Find a doctor' : 'Register Now'}
          </button>
        </div>
      </div>

      {/* Upcoming-appointment banner */}
      <NextAppointmentBanner />

      {/* About Section */}
      <h1 className="text-center mt-5 mb-6 text-blue-950 font-semibold font-serif text-4xl">About us</h1>
      <div className="About flex gap-0">
        <div className="left w-1/3">
          <img src={Doctor} alt="Doctor" className="ms-20 mb-5" />
        </div>
        <div className="right w-2/3">
          <h1 className="text-blue-500 font-semibold font-serif text-2xl">Welcome to Healing</h1>
          <p className="text-2xl text-blue-900 font-semibold font-serif">Best Care for Your Good Health.</p>
          <div className="parent-section flex ms-20 gap-3 mt-5 text-xl font-bold">
            <div className="left-para">
              <p className="mb-3">• High-quality, patient-centered healthcare</p>
              <p className="ms-3 mb-3">• Advanced medical facilities and technology</p>
              <p>• Experienced medical professionals</p>
            </div>
            <div className="right-para">
              <p className="mb-3">• Trust in safety and quality standards</p>
              <p className="ms-5">• 24/7 emergency services</p>
              <p>• Comprehensive diagnostics</p>
            </div>
          </div>
          <p className="under-para ms-20 mt-4 font-bold text-xl">
            Healing Hospital is committed to providing high-quality, patient-centered healthcare through
            advanced medical services, experienced professionals, and modern facilities. Our hospital is
            committed to meeting international healthcare standards to ensure accurate diagnosis, effective
            treatment, and continuous patient support.
          </p>
          <div className="ms-20 mt-4">
            <Link
              to="/AboutUs"
              className="inline-block bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
            >
              Read more
            </Link>
          </div>
        </div>
      </div>

      {/* 3 section */}
      <div className="section-3 relative mb-3 mt-8">
        <img src={rect} alt="rect" className="m-auto" />
        <div className="content absolute top-0 bottom-0 right-0 left-0">
          <img src={fasla} alt="faslaicon" className="m-auto mt-16" />
          <p className="text-white text-4xl text-center font-semibold font-serif mt-5">Healing Hospital offers professional medical care,</p>
          <p className="text-white text-4xl text-center font-semibold font-serif">experienced doctors, and a clean, well-organized</p>
          <p className="text-white text-4xl text-center font-semibold font-serif">environment that ensures patient comfort and</p>
          <p className="text-white text-4xl text-center font-semibold font-serif">safety.</p>
          <div className="mt-4 border text-white m-auto w-100" />
          <h1 className="text-white mt-5 text-2xl font-semibold font-serif text-center">Healing Team</h1>
        </div>
      </div>

      {/* Hospital Services */}
      <h1 className="text-white bg-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mt-4 mb-4">
        Hospital Services
      </h1>
      <p className="text-blue-900 text-3xl font-serif font-semibold text-center">
        Providing high-quality healthcare and patient-centered
      </p>
      <p className="text-blue-900 text-3xl font-serif font-semibold text-center mb-4">
        services around the clock.
      </p>
      <img src={Doctors} alt="Doctors" className="m-auto mt-5 mb-5" />

      {/* Our Services */}
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mt-4 mb-4">
        Our Services
      </h1>
      <p className="text-blue-900 text-3xl font-serif font-semibold text-center">
        Committed to international healthcare standards for safe
      </p>
      <p className="text-blue-900 text-3xl font-serif font-semibold text-center mb-4">
        and effective patient care.
      </p>

      <div className="cards m-auto w-3/4 mt-5 flex gap-5 mb-5">
        {SERVICES.map((s) => (
          <div key={s.title} className="bg-white shadow-2xl rounded-2xl w-1/4 h-52 text-center p-4">
            <img src={s.icon} alt={s.title} className="w-10 h-10 m-auto pt-2" />
            <h1 className="font-serif font-semibold mt-5">{s.title}</h1>
            <p className="font-semibold font-serif mt-3">{s.desc}</p>
          </div>
        ))}
      </div>

      {/* Specialties */}
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-7">Always Caring</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">
        Our Specialties
      </h1>
      <div className="firsCards flex gap-10 flex-wrap justify-center">
        {SPECIALTIES.slice(0, 4).map((s) => (
          <Link key={s.name} to={s.link} className="flex flex-col items-center group">
            <div className="w-40 h-40 bg-blue-950 rounded-full flex items-center justify-center group-hover:bg-blue-800 transition">
              <img src={s.icon} alt={s.name} className="w-32 h-32 object-contain" />
            </div>
            <span className="mt-3 font-semibold font-serif text-lg group-hover:text-blue-700">{s.name}</span>
          </Link>
        ))}
      </div>
      <div className="secondCards flex gap-10 flex-wrap justify-center mt-3">
        {SPECIALTIES.slice(4, 8).map((s) => (
          <Link key={s.name} to={s.link} className="flex flex-col items-center group">
            <div className="w-40 h-40 bg-blue-950 rounded-full flex items-center justify-center group-hover:bg-blue-800 transition">
              <img src={s.icon} alt={s.name} className="w-32 h-32 object-contain" />
            </div>
            <span className="mt-3 font-semibold font-serif text-lg group-hover:text-blue-700">{s.name}</span>
          </Link>
        ))}
      </div>
      <div className="secondCards flex gap-10 flex-wrap justify-center mt-3">
        {SPECIALTIES.slice(8).map((s) => (
          <Link key={s.name} to={s.link} className="flex flex-col items-center group">
            <div className="w-40 h-40 bg-blue-950 rounded-full flex items-center justify-center group-hover:bg-blue-800 transition">
              <img src={s.icon} alt={s.name} className="w-32 h-32 object-contain" />
            </div>
            <span className="mt-3 font-semibold font-serif text-lg group-hover:text-blue-700">{s.name}</span>
          </Link>
        ))}
      </div>

      {/* Our Doctors — REAL DATA */}
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-10">Trusted Care</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">
        Our Doctors
      </h1>

      {error && (
        <p className="text-center text-red-600 my-4" data-testid="doctors-error">{error}</p>
      )}

      <div className="parent-cards w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-6">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <DoctorCardSkeleton key={i} />)
          : doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
      </div>

      <div className="text-center mb-8">
        <button
          onClick={() => navigate('/Doctors')}
          className="bg-blue-950 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800"
        >
          View all doctors
        </button>
      </div>

      {/* Department */}
      <h1 className="font-semibold font-serif text-center text-3xl mt-8">Department</h1>
      <div className="cardsdepartment w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 px-4">
        {DEPARTMENT_CARDS.map((d) => (
          <div key={d.name} className="bg-gray-100 rounded-2xl p-5">
            <div className="w-14 h-14 rounded-2xl bg-blue-950 flex items-center justify-center mb-3">
              <img src={view} alt={d.name} className="w-7 h-7 invert" />
            </div>
            <h1 className="text-xl font-semibold font-serif">{d.name}</h1>
            <p className="text-gray-500 mt-1">{d.desc}</p>
            <div className="mt-4">
              <Link
                to={d.link}
                className="inline-flex items-center gap-2 text-white bg-blue-600 p-2 rounded-3xl w-44 justify-center hover:bg-blue-700"
              >
                <img src={view} alt="view" className="invert w-4 h-4" /> View
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* News */}
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-10">Better information, Better health</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">News</h1>
      <div className="parent-news grid grid-cols-1 lg:grid-cols-2 gap-4 px-4 mb-6">
        {NEWS.map((n, i) => (
          <div key={i} className="news flex bg-gray-300 p-5 rounded-2xl">
            <div>
              <img src={news1} alt="news" className="w-40 h-32 lg:w-72 lg:h-44 rounded-xl object-cover" />
            </div>
            <div className="text-left ms-3">
              <h1 className="font-semibold font-serif text-lg lg:text-2xl text-blue-700">{n.date}</h1>
              <p className="text-lg lg:text-xl font-serif mt-3 font-semibold">{n.title}</p>
              <p className="text-sm lg:text-base font-serif mt-2">{n.desc}</p>
              <div className="iconsNews flex gap-4 mt-4">
                <div className="flex items-center gap-1">
                  <img src={eyeblue} alt="eye" className="w-4 h-4" />
                  <span className="text-sm font-semibold">{n.views}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={heartburble} alt="love" className="w-4 h-4" />
                  <span className="text-sm font-semibold">{n.loves}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact */}
      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-10">Get in touch</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">Contact</h1>
      <div className="cardsincontact w-full grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 px-4">
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={conect} alt="connect" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Emergency</h1>
          <p className="text-blue-800 font-semibold font-serif">02-4213-38-17</p>
        </div>
        <div className="bg-blue-950 p-4 rounded-2xl">
          <img src={loc} alt="location" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-200">Location</h1>
          <p className="text-blue-200 font-semibold font-serif">24 Cairo Street, New Cairo, Egypt</p>
        </div>
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={email} alt="email" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Email</h1>
          <p className="text-blue-800 font-semibold font-serif">Healing@gmail.com</p>
        </div>
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={hour} alt="hour" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Working Hours</h1>
          <p className="text-blue-800 font-semibold font-serif">Emergency 24/7</p>
        </div>
      </div>
    </>
  );
}
