import React, { useState } from 'react';
import contact from '../../assets/Images/ContactImage.png';
import hour from '../../assets/Icons/hour.svg';
import loc from '../../assets/Icons/locationIcon.svg';
import emailIcon from '../../assets/Icons/emailicon.svg';
import phoneIcon from '../../assets/Icons/phoneicon.svg';
import phoneblue from '../../assets/Icons/phoneblue.svg';
import emailblue from '../../assets/Icons/emailblue.svg';
import locblue from '../../assets/Icons/locblue.svg';

const SUBMISSIONS_KEY = 'hms.contactSubmissions';

function readSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(SUBMISSIONS_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeSubmissions(arr) {
  try {
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(arr));
  } catch {
    // ignore quota
  }
}

function isValidEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }
    if (!isValidEmail(form.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    // TODO: Replace with real POST /api/Contact endpoint when backend supports it.
    // Until then we save the submission locally.
    setTimeout(() => {
      const all = readSubmissions();
      all.push({ ...form, submittedAt: new Date().toISOString() });
      writeSubmissions(all);
      setStatus({
        type: 'success',
        message: `Thank you, ${form.name.split(' ')[0]}! We'll get back to you at ${form.email} within 24 hours.`,
      });
      setForm({ name: '', email: '', message: '' });
      setSubmitting(false);
    }, 400);
  };

  return (
    <div>
      <img src={contact} alt="header" className="w-full h-full object-cover" />

      <h1 className="text-blue-500 text-2xl font-serif font-semibold text-center mt-10">Get in touch</h1>
      <h1 className="text-blue-900 font-semibold font-serif p-4 w-1/4 m-auto text-center rounded-md text-4xl mb-4">
        Contact
      </h1>

      <div className="cardsincontact w-full grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 px-4">
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={phoneIcon} alt="phone" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Emergency</h1>
          <p className="text-blue-800 font-semibold font-serif">02-4213-38-17</p>
        </div>
        <div className="bg-blue-950 p-4 rounded-2xl">
          <img src={loc} alt="location" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-200">Location</h1>
          <p className="text-blue-200 font-semibold font-serif">24 Cairo Street, New Cairo, Egypt</p>
        </div>
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={emailIcon} alt="email" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Email</h1>
          <p className="text-blue-800 font-semibold font-serif">Healing@gmail.com</p>
        </div>
        <div className="bg-blue-300 p-4 rounded-2xl">
          <img src={hour} alt="hour" className="ms-3 mt-3 mb-3 w-8 h-8" />
          <h1 className="font-semibold font-serif text-blue-800">Working Hours</h1>
          <p className="text-blue-800 font-semibold font-serif">Emergency 24/7</p>
        </div>
      </div>

      <div className="mt-10 mb-20 flex flex-col lg:flex-row justify-around gap-10 px-6" data-testid="contact-form-section">
        <div className="left max-w-md">
          <h1 className="text-2xl font-semibold font-serif">Contact With Us</h1>
          <p className="text-lg font-semibold font-serif text-gray-700 mt-4">
            We are committed to processing the information in order to contact you and talk about your
            questions.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <img src={phoneblue} alt="phone" className="w-6" />
            <p className="font-semibold font-serif">02-4213-38-17</p>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <img src={emailblue} alt="email" className="w-6" />
            <p className="font-semibold font-serif">Healing@gmail.com</p>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <img src={locblue} alt="location" className="w-6" />
            <p className="font-semibold font-serif">24 Cairo Street, New Cairo, Egypt</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="right w-full max-w-md" data-testid="contact-form">
          {status.type === 'success' && (
            <div
              className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-4"
              data-testid="form-success"
            >
              {status.message}
            </div>
          )}
          {status.type === 'error' && (
            <div
              className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-4"
              data-testid="form-error"
            >
              {status.message}
            </div>
          )}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            data-testid="contact-name"
            className="border-2 border-gray-400 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            data-testid="contact-email"
            className="border-2 border-gray-400 p-3 w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 mt-3"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Message"
            data-testid="contact-message"
            className="border-2 rounded-xl border-gray-400 mt-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full p-3.5"
          />
          <button
            type="submit"
            disabled={submitting}
            data-testid="contact-submit"
            className="mt-3 bg-blue-950 w-full rounded-xl text-white text-lg font-semibold font-serif px-4 py-2.5 hover:bg-blue-800 disabled:opacity-50"
          >
            {submitting ? 'Sending…' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
}
