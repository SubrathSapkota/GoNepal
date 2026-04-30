import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Clock } from 'lucide-react';

const FALLBACK = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80';

function SimilarCard({ item, linkTo }) {
  const img = item.imageUrls?.[0] || item.coverImage || FALLBACK;
  const subtitle = item.destinationId?.name || item.country || '';
  return (
    <Link
      to={linkTo}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={img}
          alt={item.name || item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.src = FALLBACK; }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
      </div>
      <div className="p-4">
        {subtitle && (
          <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
            <MapPin className="w-3 h-3" /> {subtitle}
          </p>
        )}
        <h4 className="font-bold text-slate-800 text-sm line-clamp-2 leading-snug">
          {item.name || item.title}
        </h4>
        {item.durationHours && (
          <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {item.durationHours}h
          </p>
        )}
        {item.durationDays && (
          <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {item.durationDays} days
          </p>
        )}
        <span className="flex items-center gap-1 text-sky-500 text-xs font-semibold mt-2">
          View <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}

export default function SimilarItems({ fetcher, currentId, buildLink, label, params = {} }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetcher({ limit: 4, ...params })
      .then(r => setItems((r.data || []).filter(i => i._id !== currentId).slice(0, 3)))
      .catch(() => {});
  }, [currentId]);          // eslint-disable-line react-hooks/exhaustive-deps

  if (!items.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-slate-100">
      <h2 className="text-2xl font-extrabold text-slate-800 mb-6">More {label}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {items.map(item => (
          <SimilarCard key={item._id} item={item} linkTo={buildLink(item)} />
        ))}
      </div>
    </section>
  );
}
