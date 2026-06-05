import React, { useEffect, useState } from 'react'
import { getDoctors } from '../../api/doctorService'
import DoctorCard from '../Doctors/DoctorCard'

import staff from '../../assets/Icons/DoctorsStaff.jpg'
import Doctor from '../../assets/Icons/Doctor-photo.jpg'
import noto from '../../assets/Icons/noto_hospital.svg'
import scope from '../../assets/Icons/Stethoscope.svg'
import bone from '../../assets/Icons/Bone Broken.svg'
import stream from '../../assets/Icons/streamline-kameleon-color_medicine-duo.svg'
import rect from '../../assets/Icons/Rectangle 52.svg'
import fasla from '../../assets/Icons/fasla.svg'
import news1 from '../../assets/Images/news1.jpg'
import eyeblue from '../../assets/Icons/eyeblue.svg'
import heartburble from '../../assets/Icons/heartburble.svg'
import hour from '../../assets/Icons/hour.svg'
import conect from '../../assets/Icons/phoneicon.svg'
import loc from '../../assets/Icons/locationIcon.svg'
import email from '../../assets/Icons/emailicon.svg'
export default function AboutUs() {
  return (
  <>
  <div className='about w-full h-screen overflow-hidden  '>
  <img src={staff} alt="header-photo" className='w-full h-full object-cover relative' />
  </div>

  {/* about 2 */}

<div className='About flex gap-0 mt-5'>

<div className="left w-1/3">
<img src={Doctor} alt="Doctor"  className='ms-20 mb-5'/>
</div>

<div className="right w-2/3">
<h1 className='text-blue-500 font-semibold font-serif text-2xl '>Welcome to Healing</h1>
<p className='text-2xl text-blue-700 font-semibold font-serif'>Best Care for Your Good Health.</p>

<div className="parent-section flex ms-20 gap-3 mt-5 text-xl font-bold">
    <div className="left-para">
<p className='mb-3'>• High-quality,patient centered healthcare </p>
<p className='ms-3 mb-3' >• Advanced medical facilities and technology  </p>
<p> • Advanced medical facilities and technology </p>
    </div>
    <div className="right-para">
<p className='mb-3'> • Experienced medical professionals </p>
<p className='ms-5'> • trust to safety and quality standards</p>
<p> And 24/7 emergency services  </p>
    </div>
</div>
<p className='under-para ms-20 mt-4 font-bold text-xl'>•Healing Hospital is committed to providing high-quality, patient-centered healthcare through advanced medical services, experienced professionals, and modern facilities  Our hospital is committed to meeting international healthcare standards to ensure accurate diagnosis, effective treatment, and continuous patient support.</p>
</div>
</div>


{/* cards */}

<div className="cards m-auto w-3/4  mt-5 flex gap-5 mb-5">
  <div className="first bg-white shadow-2xl rounded-2xl w-1/4 h-52">
<img src={noto} alt="noto" className='w-10 h-10 m-auto pt-2' />
<h1 className='font-serif font-semibold mt-5'>Emergency 24/7</h1>
<p className='font-semibold font-serif mt-3'>. Immediate care for </p>
<p className='font-serif font-semibold'>urgent cases.</p>
  </div>
  {/* 2 */}
   <div className="first bg-white shadow-2xl rounded-2xl w-1/4 h-52 ">
<img src={scope} alt="scope" className='w-10 h-10 m-auto pt-2' />
<h1 className='font-serif font-semibold mt-5'>Outpatient Clinics</h1>
<p className='font-semibold font-serif mt-3'>. Consultations in </p>
<p className='font-serif font-semibold'>various specialties.</p>
  </div>
  {/* 3 */}
   <div className="first bg-white shadow-2xl rounded-2xl w-1/4 h-52">
<img src={bone} alt="bone" className='w-10 h-10 m-auto pt-2' />
<h1 className='font-serif font-semibold mt-5'>Surgeries</h1>
<p className='font-semibold font-serif mt-3'>. General and specialized </p>
<p className='font-serif font-semibold'>procedures.</p>
  </div>
  {/* 4 */}
   <div className="first bg-white shadow-2xl rounded-2xl w-1/4 h-52 ">
<img src={stream} alt="stream" className='w-10 h-10 m-auto pt-2' />
<h1 className='font-serif font-semibold mt-5'>Diagnostics</h1>
<p className='font-semibold font-serif mt-3'>. Lab tests, X-ray, Ultrasound, </p>
<p className='font-serif font-semibold'>MRI.</p>
  </div>
</div>

{/* fasla */}
  <div className="section-3 relative mb-3">
    <img src={rect} alt="rect" className='m-auto ' />
  
    <div className="content absolute top-0 bottom-0 right-0 left-0 ">
  
  
      <img src={fasla} alt="faslaicon" className='m-auto mt-16' />
      <p className='text-white text-4xl text-center  font-semibold font-serif mt-5'>Healing Hospital offers professional medical care, </p>
      <p className='text-white text-4xl text-center  font-semibold font-serif'>experienced doctors, and a clean, well-organized </p>
      <p className='text-white text-4xl text-center  font-semibold font-serif'>environment that ensures patient comfort and</p>
      <p className='text-white text-4xl text-center  font-semibold font-serif'>safety.</p>
      <div className='mt-4 border text-white m-auto w-100  '></div>
      <h1 className='text-white mt-5 text-2xl font-semibold font-serif text-center'>Amira Kamel</h1>
    </div>
  </div>


  {/* Our doctor */}

   <h1 className='text-blue-500 text-2xl font-serif font-semibold text-center mt-10 '>Trusted Care</h1>
<h1 className='text-blue-900  font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl  mb-4'>Our Doctors</h1>
{/* News */}
 <h1 className='text-blue-500 text-2xl font-serif font-semibold text-center mt-10 '>Better information, Better health</h1>
<h1 className='text-blue-900  font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl  mb-4'>News</h1>
{/* 1 */}
<div className="parent-news flex items-center gap-2 mb-5">

  <div className="news  w-1/2 flex bg-gray-300 p-5 rounded-2xl ms-2">

<div className="left-div">
<img src={news1} alt="new" className='w-80 h-60 rounded-xl'/>
</div>
<div className="right-div text-left ms-2">
<h1 className='font-semibold font-serif text-2xl text-blue-700 '>Monday 05, march 2026</h1>
<p className='text-xl font-serif  mt-5'>Introducing Advanced Medical Technology.</p>
<p className='text-xl font-serif  mt-5 '>We are proud to introduce the latest medical technologies that enhance diagnosis </p>
<div className="iconsNews flex gap-2 ">
  <div className="partleft flex items-center gap-1  mt-10">
    <img src={eyeblue} alt="eye" />
    <h1>4k</h1>
  </div>
  <div className="partRight flex items-center gap-1  mt-10">
    <img src={heartburble} alt="love" />
    <h1>2k</h1>
  </div>
</div>
</div>

</div>

{/* 2 */}
  <div className="news  w-1/2 flex bg-gray-300 p-5 rounded-2xl ms-2">

<div className="left-div">
<img src={news1} alt="new" className='w-80 h-60 rounded-xl'/>
</div>
<div className="right-div text-left ms-2">
<h1 className='font-semibold font-serif text-2xl text-blue-700 '>Monday 05, march 2026</h1>
<p className='text-xl font-serif  mt-5'>Introducing Advanced Medical Technology.</p>
<p className='text-xl font-serif  mt-5 '>We are proud to introduce the latest medical technologies that enhance diagnosis </p>
<div className="iconsNews flex gap-2 ">
  <div className="partleft flex items-center gap-1  mt-10">
    <img src={eyeblue} alt="eye" />
    <h1>4k</h1>
  </div>
  <div className="partRight flex items-center gap-1  mt-10">
    <img src={heartburble} alt="love" />
    <h1>2k</h1>
  </div>
</div>
</div>

</div>
</div>


{/* 2 */}
<div className="parent-news flex items-center gap-2">

  <div className="news  w-1/2 flex bg-gray-300 p-5 rounded-2xl ms-2">

<div className="left-div">
<img src={news1} alt="new" className='w-80 h-60 rounded-xl'/>
</div>
<div className="right-div text-left ms-2">
<h1 className='font-semibold font-serif text-2xl text-blue-700 '>Monday 05, march 2026</h1>
<p className='text-xl font-serif  mt-5'>Introducing Advanced Medical Technology.</p>
<p className='text-xl font-serif  mt-5 '>We are proud to introduce the latest medical technologies that enhance diagnosis </p>
<div className="iconsNews flex gap-2 ">
  <div className="partleft flex items-center gap-1  mt-10">
    <img src={eyeblue} alt="eye" />
    <h1>4k</h1>
  </div>
  <div className="partRight flex items-center gap-1  mt-10">
    <img src={heartburble} alt="love" />
    <h1>2k</h1>
  </div>
</div>
</div>

</div>

{/* 2 */}
  <div className="news  w-1/2 flex bg-gray-300 p-5 rounded-2xl ms-2 ">

<div className="left-div">
<img src={news1} alt="new" className='w-80 h-60 rounded-xl'/>
</div>
<div className="right-div text-left ms-2">
<h1 className='font-semibold font-serif text-2xl text-blue-700 '>Monday 05, march 2026</h1>
<p className='text-xl font-serif  mt-5'>Introducing Advanced Medical Technology.</p>
<p className='text-xl font-serif  mt-5 '>We are proud to introduce the latest medical technologies that enhance diagnosis </p>
<div className="iconsNews flex gap-2 ">
  <div className="partleft flex items-center gap-1  mt-10">
    <img src={eyeblue} alt="eye" />
    <h1>4k</h1>
  </div>
  <div className="partRight flex items-center gap-1  mt-10">
    <img src={heartburble} alt="love" />
    <h1>2k</h1>
  </div>
</div>
</div>

</div>
</div>








{/* contact */}
<h1 className='text-blue-500 text-2xl font-serif font-semibold text-center mt-10 '>Get in touch</h1>
<h1 className='text-blue-900  font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl  mb-4'>Contact</h1>

 <div className="cardsincontact w-full flex items-center gap-6 mb-4 ">
  <div className="first-card bg-blue-300 w-1/4 p-4 h-48 rounded-2xl ms-2 ">
    <img src={conect} alt="connect" className='ms-5 mt-5 mb-5' />
    <h1 className='font-semibold font-serif text-blue-800 me-52'>Emergency</h1>
    <p className='text-blue-800 font-semibold font-serif me-48'>02-4213-38-17</p>
  </div>

  <div className="second-card bg-blue-950 w-1/4 p-4 h-48 rounded-2xl  ">
    <img src={loc} alt="location" className='ms-5 mt-5 mb-5' />
    <h1 className='font-semibold font-serif text-blue-200 me-60'>Location</h1>
    <p className='text-blue-200 font-semibold font-serif me-10'>24 Cairo Street,
New Cairo, Egypt</p>
  </div>


  <div className="first-card bg-blue-300 w-1/4 p-4 h-48 rounded-2xl ">
    <img src={email} alt="email" className='ms-5 mt-5 mb-5' />
    <h1 className='font-semibold font-serif text-blue-800 me-60'>Email</h1>
    <p className='text-blue-800 font-semibold font-serif me-30'>Healing@gmail.com</p>
  </div>

  <div className="first-card bg-blue-300 w-1/4 p-4 h-48 rounded-2xl ">
    <img src={hour} alt="hour" className='ms-5 mt-5 mb-5' />
    <h1 className='font-semibold font-serif text-blue-800 me-48'>Working Hours</h1>
    <p className='text-blue-800 font-semibold font-serif me-46'>Emergency 24/7</p>
  </div>
  </div>

  <TeamSection />
  </>
  )
}

function TeamSection() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getDoctors({ pageIndex: 1, pageSize: 4 })
      .then((data) => { if (!cancelled) setDoctors(data?.data || []); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-10" data-testid="loading">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-72 bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 mb-10"
      data-testid="team-grid"
    >
      {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
    </div>
  );
}