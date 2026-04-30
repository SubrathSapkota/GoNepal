import { Link } from 'react-router-dom';
import { Plane, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-20 h-20 bg-linear-to-br from-sky-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <Plane className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-8xl font-extrabold text-white mb-4">404</h1>
        <h2 className="text-2xl font-bold text-slate-300 mb-3">Lost in the clouds?</h2>
        <p className="text-slate-400 mb-8 max-w-sm mx-auto">
          Looks like this destination doesn't exist on our map. Let's get you back on track.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
