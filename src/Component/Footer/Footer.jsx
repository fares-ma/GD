import React from 'react';
import { Link } from 'react-router-dom';
import ratingWhite from '../../assets/Icons/ratingwhite.svg';
import facebook from '../../assets/Icons/facebookIcon.svg';
import whatsapp from '../../assets/Icons/whatsapp-fill.svg';
import youtube from '../../assets/Icons/youtube.svg';
import linkedin from '../../assets/Icons/linkedin.svg';
import phone from '../../assets/Icons/phoneicon.svg';
import email from '../../assets/Icons/emailicon.svg';
import location from '../../assets/Icons/locationIcon.svg';

const SOCIAL = [
  { name: 'Facebook', href: '#', icon: facebook },
  { name: 'WhatsApp', href: '#', icon: whatsapp },
  { name: 'YouTube', href: '#', icon: youtube },
  { name: 'LinkedIn', href: '#', icon: linkedin },
];

const QUICK_LINKS = [
  { label: 'Home', to: 'home' },
  { label: 'About Us', to: 'AboutUs' },
  { label: 'Specialties', to: 'Specialties' },
  { label: 'Doctors', to: 'Doctors' },
  { label: 'Book Appointment', to: 'Appointement' },
  { label: 'Departments', to: 'department' },
  { label: 'Contact', to: 'contact' },
];

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white">
      <div className="mx-auto w-full px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center text-2xl font-bold">
              <img src={ratingWhite} alt="rating" className="me-3 w-8" />
              Healing
            </div>
            <h2 className="font-bold mt-4 text-lg">
              "Providing quality healthcare services"
            </h2>
            <ul className="flex gap-3 items-center mt-4">
              {SOCIAL.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={s.name}
                    title={s.name}
                    className="w-10 h-10 bg-white rounded-md flex items-center justify-center hover:scale-110 transition"
                  >
                    <img src={s.icon} alt={s.name} className="w-5 h-5 object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="mb-4 font-bold text-xl">Links</h2>
            <ul className="font-medium space-y-2">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:underline hover:text-blue-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="mb-4 font-bold text-xl">Support</h2>
            <ul className="font-medium space-y-2">
              <li>
                <Link to="contact" className="hover:underline hover:text-blue-200">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="AboutUs" className="hover:underline hover:text-blue-200">
                  How it works
                </Link>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-blue-200">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:underline hover:text-blue-200">Terms &amp; Conditions</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-4 font-bold text-xl">Contact</h2>
            <ul className="font-medium space-y-3">
              <li className="flex items-center gap-3">
                <img src={phone} alt="phone" className="w-5" />
                <span>02-4213-38-17</span>
              </li>
              <li className="flex items-center gap-3">
                <img src={email} alt="email" className="w-5" />
                <a href="mailto:Healing@gmail.com" className="hover:underline">Healing@gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <img src={location} alt="address" className="w-5 mt-0.5" />
                <span>24 Cairo Street, New Cairo, Egypt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="px-0 py-6 mt-8 border-t border-blue-800 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <span className="text-sm">
            © {new Date().getFullYear()} Healing Hospital. All rights reserved.
          </span>
          <span className="text-sm">Terms &amp; Conditions | Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
