import React, { useState, useEffect } from 'react';

const PREF_KEY = 'hms.preferences';

const DEFAULTS = {
  emailNotifications: true,
  smsNotifications: false,
  appointmentReminders: true,
  newsletter: false,
  language: 'en',
  theme: 'light',
};

function readPrefs() {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function Toggle({ checked, onChange, label, description, testId }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex-1 pr-4">
        <p className="font-semibold text-gray-900">{label}</p>
        {description && <p className="text-sm text-gray-500">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        data-testid={testId}
        role="switch"
        aria-checked={checked}
        className={`relative w-12 h-6 rounded-full transition ${
          checked ? 'bg-blue-950' : 'bg-gray-300'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            checked ? 'translate-x-6' : ''
          }`}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const [prefs, setPrefs] = useState(readPrefs);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1500);
    return () => clearTimeout(t);
  }, [prefs]);

  const setPref = (key) => (value) => setPrefs((p) => ({ ...p, [key]: value }));

  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-serif font-semibold text-blue-950">Settings</h1>
        {saved && (
          <span data-testid="settings-saved" className="text-sm text-green-600 font-semibold">
            Saved
          </span>
        )}
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold font-serif text-gray-900 mb-2">Notifications</h2>
        <p className="text-sm text-gray-500 mb-4">
          Choose what we send you. (Saved locally — backend notification preferences not yet available.)
        </p>
        <Toggle
          checked={prefs.emailNotifications}
          onChange={setPref('emailNotifications')}
          label="Email notifications"
          description="Receive appointment confirmations and updates by email."
          testId="toggle-email"
        />
        <Toggle
          checked={prefs.smsNotifications}
          onChange={setPref('smsNotifications')}
          label="SMS notifications"
          description="Receive text messages for urgent updates."
          testId="toggle-sms"
        />
        <Toggle
          checked={prefs.appointmentReminders}
          onChange={setPref('appointmentReminders')}
          label="Appointment reminders"
          description="Get a reminder 24 hours before your visit."
          testId="toggle-reminders"
        />
        <Toggle
          checked={prefs.newsletter}
          onChange={setPref('newsletter')}
          label="Health newsletter"
          description="Monthly updates on health tips and hospital news."
          testId="toggle-newsletter"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-lg font-semibold font-serif text-gray-900 mb-4">Preferences</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Language</label>
            <select
              value={prefs.language}
              onChange={(e) => setPref('language')(e.target.value)}
              className="w-full md:w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-950"
            >
              <option value="en">English</option>
              <option value="ar">Arabic (coming soon)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Theme</label>
            <select
              value={prefs.theme}
              onChange={(e) => setPref('theme')(e.target.value)}
              className="w-full md:w-1/2 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-950"
            >
              <option value="light">Light</option>
              <option value="dark">Dark (coming soon)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
