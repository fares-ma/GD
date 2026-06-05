import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getMe } from '../../api/authService';
import { getProfile, updateProfile } from '../../api/profileService';
import Avatar from '../Avatar/Avatar';

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [extra, setExtra] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    bloodType: '',
    street: '',
    city: '',
    country: '',
    postalCode: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const me = await getMe();
        if (cancelled) return;
        setProfile(me);
        const ext = getProfile(me.id);
        setExtra(ext);
        setForm({
          fullName: me.fullName || '',
          email: me.email || '',
          phone: ext.phone || '',
          dateOfBirth: ext.dateOfBirth || '',
          gender: ext.gender || '',
          bloodType: ext.bloodType || '',
          street: ext.address?.street || '',
          city: ext.address?.city || '',
          country: ext.address?.country || '',
          postalCode: ext.address?.postalCode || '',
        });
      } catch {
        if (!cancelled) {
          setProfile(user);
          setExtra(getProfile(user?.id));
        }
      }
    })();
    return () => { cancelled = true; };
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const userId = profile?.id || user?.id;
      setProfile((p) => ({ ...p, fullName: form.fullName, email: form.email }));
      updateProfile(userId, {
        phone: form.phone,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        bloodType: form.bloodType,
        address: {
          street: form.street,
          city: form.city,
          country: form.country,
          postalCode: form.postalCode,
        },
      });
      setEditing(false);
      setMessage('Profile updated successfully.');
    } catch {
      setMessage('Could not update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const data = profile || user || {};
  const ext = extra || {};

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-950';

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <h1 className="text-3xl font-serif font-semibold text-blue-950 mb-6">My Profile</h1>

      {message && (
        <div
          className={`px-4 py-2 rounded-xl mb-4 text-sm ${
            message.includes('successfully')
              ? 'bg-green-50 border border-green-400 text-green-700'
              : 'bg-red-50 border border-red-400 text-red-700'
          }`}
          data-testid="profile-message"
        >
          {message}
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-6">
          <Avatar name={data.fullName || data.email} size="lg" />
          <div>
            <h2 className="text-2xl font-semibold font-serif">{data.fullName || 'Patient'}</h2>
            <p className="text-sm text-gray-600">{data.email}</p>
            <div className="mt-1 flex gap-2 flex-wrap">
              {(data.roles || (data.role ? [data.role] : [])).map((r) => (
                <span key={r} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full font-semibold">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        {!editing ? (
          <div data-testid="profile-display" className="space-y-4">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="text-xs text-gray-500">Full name</dt>
                <dd className="font-semibold">{data.fullName || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Email</dt>
                <dd className="font-semibold">{data.email || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Phone</dt>
                <dd className="font-semibold">{ext.phone || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Date of Birth</dt>
                <dd className="font-semibold">{ext.dateOfBirth || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Gender</dt>
                <dd className="font-semibold">{ext.gender || '—'}</dd>
              </div>
              <div>
                <dt className="text-xs text-gray-500">Blood Type</dt>
                <dd className="font-semibold">{ext.bloodType || '—'}</dd>
              </div>
              <div className="md:col-span-2">
                <dt className="text-xs text-gray-500">Address</dt>
                <dd className="font-semibold">
                  {[ext.address?.street, ext.address?.city, ext.address?.country]
                    .filter(Boolean)
                    .join(', ') || '—'}
                </dd>
              </div>
              {ext.allergies?.length > 0 && (
                <div className="md:col-span-2">
                  <dt className="text-xs text-gray-500">Allergies</dt>
                  <dd className="font-semibold">{ext.allergies.join(', ')}</dd>
                </div>
              )}
              {ext.medicalHistory?.length > 0 && (
                <div className="md:col-span-2">
                  <dt className="text-xs text-gray-500">Medical History</dt>
                  <dd className="font-semibold">{ext.medicalHistory.join(', ')}</dd>
                </div>
              )}
            </dl>
            <div className="mt-4">
              <button
                onClick={() => setEditing(true)}
                data-testid="edit-profile"
                className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800"
              >
                Edit profile
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} data-testid="profile-form" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full name</label>
                <input
                  value={form.fullName}
                  onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                  data-testid="profile-name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  data-testid="profile-email"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => setForm((f) => ({ ...f, dateOfBirth: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Gender</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Blood Type</label>
                <select
                  value={form.bloodType}
                  onChange={(e) => setForm((f) => ({ ...f, bloodType: e.target.value }))}
                  className={inputClass}
                >
                  <option value="">Select</option>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Street</label>
                <input
                  value={form.street}
                  onChange={(e) => setForm((f) => ({ ...f, street: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">City</label>
                <input
                  value={form.city}
                  onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Country</label>
                <input
                  value={form.country}
                  onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                type="submit"
                disabled={saving}
                data-testid="save-profile"
                className="bg-blue-950 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-800 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setForm({
                    fullName: data.fullName || '',
                    email: data.email || '',
                    phone: ext.phone || '',
                    dateOfBirth: ext.dateOfBirth || '',
                    gender: ext.gender || '',
                    bloodType: ext.bloodType || '',
                    street: ext.address?.street || '',
                    city: ext.address?.city || '',
                    country: ext.address?.country || '',
                    postalCode: ext.address?.postalCode || '',
                  });
                }}
                className="px-5 py-2 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
