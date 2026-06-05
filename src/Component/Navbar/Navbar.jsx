import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUnreadCount } from '../../api/notificationService';
import rating from '../../assets/Icons/rating.svg';
import ep_search from '../../assets/Icons/ep_search.svg';
import wordpress_bell from '../../assets/Icons/wordpress_bell.svg';
import personal from '../../assets/Icons/personal.svg';
import ratingWhite from '../../assets/Icons/ratingwhite.svg';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      setNotifCount(getUnreadCount(user.id));
    }
  }, [isAuthenticated, user?.id]);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    if (!q) return;
    navigate(`/Doctors?q=${encodeURIComponent(q)}`);
  };

  const userName = user?.fullName || user?.name || user?.email?.split('@')[0] || 'User';
  const userInitials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      {/* Top bar */}
      <div className="nav p-6 flex justify-around items-center">
        <div className="left-side">
          <Link to="/home" className="left flex text-4xl font-bold text-blue-950 hover:opacity-80">
            <img src={rating} alt="rating" className="me-3" /> Healing
          </Link>
        </div>

        <form className="input flex relative" onSubmit={handleSearch} role="search">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-testid="navbar-search"
            className="border-0 w-xl bg-gray-100 p-3 pl-8 rounded-md focus:outline-none"
            placeholder="Search about specialty, doctor"
          />
          <button type="submit" aria-label="Search" className="absolute left-1 top-3 cursor-pointer">
            <img src={ep_search} alt="searchIcon" />
          </button>
        </form>

        <div className="right-side flex justify-center items-center gap-4">
          {isAuthenticated && (
            <div className="relative cursor-pointer" title={`${notifCount} new notification${notifCount !== 1 ? 's' : ''}`}>
              <img
                src={wordpress_bell}
                alt="notifications"
                className="w-7 h-7 rounded-md"
              />
              {notifCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {notifCount}
                </span>
              )}
            </div>
          )}

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                data-testid="user-menu-button"
                className="flex items-center gap-2 cursor-pointer"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
              >
                <div className="w-10 h-10 rounded-full bg-blue-950 text-white flex items-center justify-center font-bold text-sm">
                  {userInitials}
                </div>
              </button>

              {menuOpen && (
                <div
                  data-testid="user-menu"
                  className="absolute right-0 top-12 w-56 bg-white shadow-xl rounded-xl border border-gray-100 z-50"
                  role="menu"
                >
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-gray-800 text-sm truncate">{userName}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => { setMenuOpen(false); navigate('/home'); }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                    role="menuitem"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); navigate('/MyAppointments'); }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                    role="menuitem"
                  >
                    My Appointments
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); navigate('/Profile'); }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                    role="menuitem"
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); navigate('/Settings'); }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                    role="menuitem"
                  >
                    Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    data-testid="logout-button"
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-gray-100"
                    role="menuitem"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('/Login')}
              className="bg-blue-950 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Log in
            </button>
          )}
        </div>
      </div>

      {/* Main nav */}
      <div className="nav bg-blue-950 p-2 pb-6 flex gap-60 items-center relative">
        <div className="left-side">
          <div className="left flex text-4xl font-bold text-white">
            <img src={ratingWhite} alt="rating" className="me-3" /> Healing
          </div>
        </div>

        <div className="right mt-3">
          <ul className="flex gap-10 font-semibold text-xl text-white">
            <li><Link to="/home" className="hover:text-blue-200">Home</Link></li>
            <li><Link to="/AboutUs" className="hover:text-blue-200">About Us</Link></li>
            <li><Link to="/Specialties" className="hover:text-blue-200">Specialties</Link></li>
            <li><Link to="/Doctors" className="hover:text-blue-200">Doctors</Link></li>
            <li><Link to="/department" className="hover:text-blue-200">Departments</Link></li>
            <li><Link to="/Appointement" className="hover:text-blue-200">Appointment</Link></li>
            <li><Link to="/contact" className="hover:text-blue-200">Contact</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}
