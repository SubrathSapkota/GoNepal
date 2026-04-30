import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sliders,
  Wallet,
  Calendar,
  Compass,
  MapPin,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Save,
} from 'lucide-react';
import { getPreferences, savePreferences } from '../api/preferences';
import { useAuth } from '../context/AuthContext';

const NEPAL_DESTINATIONS = [
  'Kathmandu', 'Pokhara', 'Chitwan', 'Lumbini', 'Nagarkot',
  'Bandipur', 'Mustang', 'Everest Region', 'Annapurna Region',
  'Langtang', 'Patan', 'Bhaktapur', 'Manang', 'Ilam',
];

const TRAVEL_STYLES = [
  {
    value: 'relaxed',
    label: 'Relaxed',
    emoji: '🌿',
    desc: 'Slow pace, comfortable stays, cultural experiences',
  },
  {
    value: 'adventure',
    label: 'Adventure',
    emoji: '🧗',
    desc: 'Trekking, rafting, challenging terrains',
  },
  {
    value: 'family',
    label: 'Family',
    emoji: '👨‍👩‍👧',
    desc: 'Kid-friendly, safe routes, group-oriented',
  },
  {
    value: 'luxury',
    label: 'Luxury',
    emoji: '✨',
    desc: 'Premium hotels, guided tours, exclusive experiences',
  },
];

const INITIAL = {
  activeBudgetMin: '',
  activeBudgetMax: '',
  activeDays: 7,
  travelStyle: 'relaxed',
  preferredDestinations: [],
};

export default function TripPreferences() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL);
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getPreferences()
      .then(({ data }) => {
        if (data.data) {
          const p = data.data;
          setForm({
            activeBudgetMin: p.activeBudgetMin ?? '',
            activeBudgetMax: p.activeBudgetMax ?? '',
            activeDays: p.activeDays ?? 7,
            travelStyle: p.travelStyle ?? 'relaxed',
            preferredDestinations: p.preferredDestinations ?? [],
          });
        }
      })
      .catch(() => {})
      .finally(() => setFetching(false));
  }, []);

  const toggleDestination = (dest) => {
    setForm((prev) => ({
      ...prev,
      preferredDestinations: prev.preferredDestinations.includes(dest)
        ? prev.preferredDestinations.filter((d) => d !== dest)
        : [...prev.preferredDestinations, dest],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    const min = Number(form.activeBudgetMin);
    const max = Number(form.activeBudgetMax);
    if (form.activeBudgetMin && form.activeBudgetMax && min > max) {
      setError('Minimum budget cannot exceed maximum budget.');
      return;
    }

    setSaving(true);
    try {
      await savePreferences({
        activeBudgetMin: min || 0,
        activeBudgetMax: max || 0,
        activeDays: form.activeDays,
        travelStyle: form.travelStyle,
        preferredDestinations: form.preferredDestinations,
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save preferences.');
    } finally {
      setSaving(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-600 text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
            <Sliders className="w-3.5 h-3.5" />
            Travel Preferences
          </div>
          <h1 className="text-3xl font-extrabold text-slate-800">
            Personalise your experience
          </h1>
          <p className="text-slate-500 mt-1.5">
            Hey <span className="font-semibold text-slate-700">{user?.name?.split(' ')[0]}</span>! Tell us how you like to travel and we'll craft perfect AI-powered itineraries just for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ── Budget ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                <Wallet className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-sm">Budget Range</h2>
                <p className="text-xs text-slate-500">Your comfortable spending range per trip (USD)</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Minimum ($)</label>
                <input
                  type="number"
                  min="0"
                  value={form.activeBudgetMin}
                  onChange={(e) => setForm((p) => ({ ...p, activeBudgetMin: e.target.value }))}
                  placeholder="e.g. 500"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Maximum ($)</label>
                <input
                  type="number"
                  min="0"
                  value={form.activeBudgetMax}
                  onChange={(e) => setForm((p) => ({ ...p, activeBudgetMax: e.target.value }))}
                  placeholder="e.g. 2000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>

          {/* ── Trip Duration ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-sky-50 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-sky-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-sm">Trip Duration</h2>
                <p className="text-xs text-slate-500">Typical number of days you prefer to travel</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-sm">Days</span>
                <span className="text-2xl font-extrabold text-sky-600 tabular-nums">
                  {form.activeDays}{' '}
                  <span className="text-sm font-normal text-slate-400">days</span>
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={form.activeDays}
                onChange={(e) => setForm((p) => ({ ...p, activeDays: Number(e.target.value) }))}
                className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>1 day</span>
                <span>15 days</span>
                <span>30 days</span>
              </div>
            </div>
          </div>

          {/* ── Travel Style ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-violet-50 rounded-lg flex items-center justify-center">
                <Compass className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-sm">Travel Style</h2>
                <p className="text-xs text-slate-500">How do you like to experience a destination?</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {TRAVEL_STYLES.map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, travelStyle: style.value }))}
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    form.travelStyle === style.value
                      ? 'border-sky-500 bg-sky-50'
                      : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                  }`}
                >
                  <span className="text-2xl leading-none">{style.emoji}</span>
                  <div>
                    <p className={`text-sm font-semibold ${form.travelStyle === style.value ? 'text-sky-700' : 'text-slate-700'}`}>
                      {style.label}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{style.desc}</p>
                  </div>
                  {form.travelStyle === style.value && (
                    <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 ml-auto mt-0.5" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* ── Preferred Destinations ── */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
                <MapPin className="w-4 h-4 text-rose-500" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 text-sm">Preferred Destinations</h2>
                <p className="text-xs text-slate-500">Select the Nepal destinations you're interested in</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {NEPAL_DESTINATIONS.map((dest) => {
                const selected = form.preferredDestinations.includes(dest);
                return (
                  <button
                    key={dest}
                    type="button"
                    onClick={() => toggleDestination(dest)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                      selected
                        ? 'bg-sky-500 border-sky-500 text-white shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-600'
                    }`}
                  >
                    {selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {dest}
                  </button>
                );
              })}
            </div>
            {form.preferredDestinations.length > 0 && (
              <p className="text-xs text-slate-400 mt-3">
                {form.preferredDestinations.length} destination{form.preferredDestinations.length > 1 ? 's' : ''} selected
              </p>
            )}
          </div>

          {/* ── Feedback messages ── */}
          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm px-4 py-3 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Preferences saved successfully!
            </div>
          )}

          {/* ── Submit ── */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="text-sm text-slate-500 hover:text-slate-700 font-medium transition-colors"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-lg hover:opacity-95 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {saving ? 'Saving…' : 'Save preferences'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
