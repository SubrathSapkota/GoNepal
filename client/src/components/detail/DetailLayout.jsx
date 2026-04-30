import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Loader2, AlertTriangle } from 'lucide-react';
import ImageGallery from './ImageGallery';

export function DetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50 pt-16 animate-pulse">
      <div className="h-96 bg-slate-200" />
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="h-4 bg-slate-200 rounded-full w-1/4" />
          <div className="h-8 bg-slate-200 rounded-full w-2/3" />
          <div className="h-4 bg-slate-200 rounded-full w-full" />
          <div className="h-4 bg-slate-200 rounded-full w-5/6" />
          <div className="h-4 bg-slate-200 rounded-full w-4/6" />
        </div>
        <div className="h-64 bg-slate-200 rounded-2xl" />
      </div>
    </div>
  );
}

export function DetailError({ message }) {
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 pt-16 flex items-center justify-center">
      <div className="text-center px-4">
        <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-700 mb-2">Something went wrong</h2>
        <p className="text-slate-500 text-sm mb-6">{message || 'Item not found.'}</p>
        <button onClick={() => nav(-1)} className="flex items-center gap-2 bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium mx-auto hover:bg-slate-700 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Go back
        </button>
      </div>
    </div>
  );
}

export default function DetailLayout({ imageUrls, title, backTo, children }) {
  const nav = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      {/* Back button */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <button
          onClick={() => nav(backTo || -1)}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-medium transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Explore
        </button>
      </div>

      {/* Gallery */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <ImageGallery imageUrls={imageUrls} title={title} />
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {children}
      </div>
    </div>
  );
}
