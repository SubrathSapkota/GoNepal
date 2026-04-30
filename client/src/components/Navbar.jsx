import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu, X, Plane, ChevronDown,
  User, Sliders, LogOut, MessageSquare, ClipboardList,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Explore', path: '/explore' },
  { label: 'Chat', path: '/chat' },
  { label: 'Preparations', path: '/preparations' },
  { label: 'About', path: '/about' },
];

const userMenuItems = [
  { icon: MessageSquare, label: 'AI Trip Planner', path: '/chat', highlight: true },
  { icon: Sliders, label: 'Trip Preferences', path: '/preferences' },
  { icon: ClipboardList, label: 'Preparations', path: '/preparations' },
  { icon: User, label: 'Profile', path: '/profile' },
];

function Avatar({ name, size = 'md' }) {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';
  const sz = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';
  return (
    <div className={`${sz} rounded-full bg-linear-to-br from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white shrink-0 select-none`}>
      {initials}
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navSolid = scrolled || !['/', ].includes(location.pathname);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        navSolid ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-9 h-9 bg-linear-to-br from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Plane className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold tracking-tight transition-colors ${navSolid ? 'text-slate-800' : 'text-white'}`}>
              Travellers
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.path
                    ? navSolid ? 'bg-sky-100 text-sky-600' : 'bg-white/20 text-white'
                    : navSolid ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              /* ── User dropdown ── */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all ${
                    navSolid
                      ? 'hover:bg-slate-100'
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Avatar name={user.name} />
                  <span className={`text-sm font-medium max-w-[120px] truncate ${navSolid ? 'text-slate-700' : 'text-white'}`}>
                    {user.name?.split(' ')[0]}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''} ${navSolid ? 'text-slate-500' : 'text-white/70'}`}
                  />
                </button>

                {/* Dropdown panel */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* User info header */}
                    <div className="px-4 py-3.5 border-b border-slate-100 bg-slate-50">
                      <div className="flex items-center gap-3">
                        <Avatar name={user.name} />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                          <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Menu items */}
                    <div className="py-1.5">
                      {userMenuItems.map(({ icon: Icon, label, path, highlight }) => (
                        <Link
                          key={path}
                          to={path}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                            highlight
                              ? 'text-sky-600 hover:bg-sky-50 font-medium'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${highlight ? 'text-sky-500' : 'text-slate-400'}`} />
                          {label}
                          {highlight && (
                            <span className="ml-auto text-[10px] bg-sky-100 text-sky-600 font-semibold px-1.5 py-0.5 rounded-full">
                              AI
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>

                    {/* Sign out */}
                    <div className="border-t border-slate-100 py-1.5">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* ── Guest buttons ── */
              <>
                <Link
                  to="/login"
                  className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                    navSolid ? 'text-slate-600 hover:text-slate-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-semibold px-5 py-2 bg-linear-to-r from-sky-500 to-indigo-600 text-white rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              navSolid ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-slate-100 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                location.pathname === link.path
                  ? 'bg-sky-50 text-sky-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </Link>
          ))}

          {user ? (
            <>
              <div className="border-t border-slate-100 mt-2 pt-3 px-4 flex items-center gap-3 mb-2">
                <Avatar name={user.name} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              {userMenuItems.map(({ icon: Icon, label, path, highlight }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all ${
                    highlight
                      ? 'text-sky-600 bg-sky-50 font-medium'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${highlight ? 'text-sky-500' : 'text-slate-400'}`} />
                  {label}
                  {highlight && (
                    <span className="ml-auto text-[10px] bg-sky-100 text-sky-600 font-semibold px-1.5 py-0.5 rounded-full">
                      AI
                    </span>
                  )}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors mt-1"
              >
                <LogOut className="w-4 h-4" />
                Sign out
              </button>
            </>
          ) : (
            <div className="pt-2 pb-1 flex flex-col gap-2 border-t border-slate-100 mt-2">
              <Link
                to="/login"
                className="text-center text-sm font-medium px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="text-center text-sm font-semibold px-4 py-2.5 bg-linear-to-r from-sky-500 to-indigo-600 text-white rounded-xl"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
