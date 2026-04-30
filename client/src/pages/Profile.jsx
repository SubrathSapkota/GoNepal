import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Shield, Calendar, Edit3, LogOut, CheckCircle2, AlertCircle, Eye, EyeOff, ArrowRight, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function Alert({ type, msg }) {
  if (!msg) return null;
  const s = type === 'success'
    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
    : 'bg-red-50 border-red-200 text-red-800';
  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div className={`flex items-center gap-2 border rounded-xl px-4 py-3 text-sm ${s}`}>
      <Icon className="w-4 h-4 shrink-0" />{msg}
    </div>
  );
}

function Section({ title, icon: Icon, children }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-50 flex items-center gap-2">
        <Icon className="w-5 h-5 text-sky-500" />
        <h2 className="font-bold text-slate-800">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Field({ label, value, icon: Icon }) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-none">
      <div className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4 text-slate-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400 mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-slate-800 truncate">{value || '—'}</p>
      </div>
    </div>
  );
}

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();

  // Edit profile state
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [saving, setSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });

  // Change password state
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [passMsg, setPassMsg] = useState({ type: '', text: '' });

  const handleSaveProfile = async () => {
    if (!editName.trim()) return setProfileMsg({ type: 'error', text: 'Name cannot be empty.' });
    setSaving(true);
    setProfileMsg({ type: '', text: '' });
    try {
      const { data } = await api.patch('/auth/me', { name: editName.trim(), phone: editPhone.trim() });
      updateUser(data.user || { name: editName.trim(), phone: editPhone.trim() });
      setProfileMsg({ type: 'success', text: 'Profile updated successfully!' });
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!oldPass || !newPass) return setPassMsg({ type: 'error', text: 'Both fields are required.' });
    if (newPass.length < 6) return setPassMsg({ type: 'error', text: 'New password must be at least 6 characters.' });
    setPassLoading(true);
    setPassMsg({ type: '', text: '' });
    try {
      await api.patch('/auth/password', { oldPassword: oldPass, newPassword: newPass });
      setPassMsg({ type: 'success', text: 'Password changed successfully!' });
      setOldPass(''); setNewPass('');
    } catch (err) {
      setPassMsg({ type: 'error', text: err.response?.data?.message || 'Incorrect current password.' });
    } finally {
      setPassLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      {/* ── Profile Hero ── */}
      <div className="bg-linear-to-br from-slate-900 via-slate-800 to-sky-950 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-24 h-24 bg-linear-to-br from-sky-500 to-indigo-600 rounded-3xl flex items-center justify-center shrink-0 shadow-xl">
            <span className="text-4xl font-black text-white">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-extrabold">{user?.name}</h1>
            <p className="text-slate-300 mt-1">{user?.email}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${user?.role === 'admin' ? 'bg-rose-500' : 'bg-sky-600'}`}>
                {user?.role?.toUpperCase()}
              </span>
              <span className="text-xs text-slate-400">
                Member since {formatDate(user?.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        {/* ── Profile Info (read-only) ── */}
        <Section title="Account Details" icon={User}>
          <Field label="Full Name" value={user?.name} icon={User} />
          <Field label="Email Address" value={user?.email} icon={Mail} />
          <Field label="Phone" value={user?.phone} icon={Phone} />
          <Field label="Role" value={user?.role} icon={Shield} />
          <Field label="Member Since" value={formatDate(user?.createdAt)} icon={Calendar} />
        </Section>

        {/* ── Edit Profile ── */}
        <Section title="Edit Profile" icon={Edit3}>
          <div className="space-y-4">
            <Alert type={profileMsg.type} msg={profileMsg.text} />
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Full Name</label>
              <input
                type="text" value={editName} onChange={e => setEditName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Phone (optional)</label>
              <input
                type="tel" value={editPhone} onChange={e => setEditPhone(e.target.value)}
                placeholder="+977 98XXXXXXXX"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400 transition-all"
              />
            </div>
            <button
              onClick={handleSaveProfile} disabled={saving}
              className="bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </Section>

        {/* ── Change Password ── */}
        <Section title="Change Password" icon={Shield}>
          <div className="space-y-4">
            <Alert type={passMsg.type} msg={passMsg.text} />
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Current Password</label>
              <div className="relative">
                <input
                  type={showOld ? 'text' : 'password'} value={oldPass} onChange={e => setOldPass(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400 transition-all"
                />
                <button type="button" onClick={() => setShowOld(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">New Password</label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'} value={newPass} onChange={e => setNewPass(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400/50 focus:border-sky-400 transition-all"
                />
                <button type="button" onClick={() => setShowNew(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              onClick={handleChangePassword} disabled={passLoading}
              className="bg-slate-800 text-white font-semibold px-6 py-2.5 rounded-xl text-sm hover:bg-slate-700 disabled:opacity-60 transition-colors"
            >
              {passLoading ? 'Updating…' : 'Change Password'}
            </button>
          </div>
        </Section>

        {/* ── Quick Links ── */}
        <Section title="Quick Actions" icon={Settings}>
          <div className="space-y-2">
            <Link to="/preferences" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group">
              <span className="text-sm font-medium text-slate-700">Trip Preferences</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
            </Link>
            <Link to="/explore" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group">
              <span className="text-sm font-medium text-slate-700">Explore Destinations</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
            </Link>
            <Link to="/chat" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group">
              <span className="text-sm font-medium text-slate-700">AI Trip Planner</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </Section>

        {/* ── Danger Zone ── */}
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
          <h3 className="font-bold text-red-800 mb-1">Sign Out</h3>
          <p className="text-sm text-red-600 mb-4">You will be redirected to the login page.</p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
