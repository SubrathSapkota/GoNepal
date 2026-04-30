import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Globe, MapPin, Zap, BedDouble, Utensils, Package, Compass,
  Search, SlidersHorizontal, Star, Clock, Wallet, ChevronRight,
  Mountain, TreePine, Leaf, X,
} from 'lucide-react';
import {
  fetchDestinations, fetchPlaces, fetchActivities,
  fetchAccommodations, fetchRestaurants, fetchTourPackages,
} from '../api/explore';

/* ─── Tab config ──────────────────────────────────────────── */
const TABS = [
  { id: 'destinations', label: 'Destinations', icon: Globe,      gradient: 'from-sky-500 to-blue-600',    light: 'bg-sky-50 text-sky-700 border-sky-200' },
  { id: 'places',       label: 'Places',       icon: MapPin,     gradient: 'from-rose-500 to-pink-600',   light: 'bg-rose-50 text-rose-700 border-rose-200' },
  { id: 'activities',   label: 'Activities',   icon: Zap,        gradient: 'from-amber-500 to-orange-500',light: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'stays',        label: 'Stays',        icon: BedDouble,  gradient: 'from-violet-500 to-purple-600',light: 'bg-violet-50 text-violet-700 border-violet-200' },
  { id: 'restaurants',  label: 'Restaurants',  icon: Utensils,   gradient: 'from-emerald-500 to-teal-600',light: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { id: 'packages',     label: 'Tour Packages',icon: Package,    gradient: 'from-indigo-500 to-blue-700', light: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  { id: 'trips',        label: 'Trips',        icon: Compass,    gradient: 'from-orange-500 to-red-500',  light: 'bg-orange-50 text-orange-700 border-orange-200' },
];

const TYPE_COLORS = {
  city: 'bg-blue-100 text-blue-700',
  region: 'bg-teal-100 text-teal-700',
  trek: 'bg-amber-100 text-amber-700',
  route: 'bg-violet-100 text-violet-700',
};

const DIFFICULTY_COLORS = {
  easy: 'bg-emerald-100 text-emerald-700',
  moderate: 'bg-amber-100 text-amber-700',
  hard: 'bg-red-100 text-red-700',
};

const SUB_COLORS = {
  short_trek: 'bg-amber-100 text-amber-700',
  helicopter_ride: 'bg-sky-100 text-sky-700',
  wildlife_tour: 'bg-emerald-100 text-emerald-700',
  rafting: 'bg-blue-100 text-blue-700',
  adventure: 'bg-orange-100 text-orange-700',
  photography: 'bg-violet-100 text-violet-700',
  cultural: 'bg-rose-100 text-rose-700',
  other: 'bg-slate-100 text-slate-600',
};

const CATEGORY_COLORS = {
  heritage: 'bg-amber-100 text-amber-700',
  religious: 'bg-rose-100 text-rose-700',
  lake: 'bg-sky-100 text-sky-700',
  viewpoint: 'bg-violet-100 text-violet-700',
  museum: 'bg-indigo-100 text-indigo-700',
  park: 'bg-emerald-100 text-emerald-700',
  market: 'bg-orange-100 text-orange-700',
  waterfall: 'bg-blue-100 text-blue-700',
  cave: 'bg-slate-100 text-slate-600',
  other: 'bg-slate-100 text-slate-600',
};

const ROUTE_COLORS = {
  tour: 'bg-sky-100 text-sky-700',
  trek: 'bg-amber-100 text-amber-700',
  mixed: 'bg-violet-100 text-violet-700',
};

const STAR_COLORS = { 5: 'bg-amber-100 text-amber-700', 4: 'bg-sky-100 text-sky-700', 3: 'bg-slate-100 text-slate-600' };

const formatNPR = (n) => n ? `NPR ${n.toLocaleString()}` : '—';
const formatUSD = (n) => n ? `$${n.toLocaleString()}` : '—';

/* ─── Shared fallback image ───────────────────────────────── */
const FALLBACK = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80';
const img = (urls) => (urls?.length ? urls[0] : FALLBACK);

/* ─── Skeleton card ───────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse">
      <div className="h-48 bg-slate-200" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-slate-200 rounded-full w-1/3" />
        <div className="h-5 bg-slate-200 rounded-full w-3/4" />
        <div className="h-3 bg-slate-200 rounded-full w-full" />
        <div className="h-3 bg-slate-200 rounded-full w-2/3" />
        <div className="flex gap-2 pt-1">
          <div className="h-5 bg-slate-200 rounded-full w-16" />
          <div className="h-5 bg-slate-200 rounded-full w-20" />
        </div>
      </div>
    </div>
  );
}

/* ─── Empty state ─────────────────────────────────────────── */
function EmptyState({ label }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
        <Mountain className="w-8 h-8 text-slate-300" />
      </div>
      <p className="text-slate-500 font-medium">No {label} found</p>
      <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
    </div>
  );
}

/* ─── Cards ───────────────────────────────────────────────── */
function CardShell({ image, children, ribbon }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col">
      <div className="relative h-48 overflow-hidden shrink-0">
        <img src={image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" onError={(e) => { e.target.src = FALLBACK; }} />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent" />
        {ribbon}
      </div>
      <div className="p-4 flex flex-col flex-1">{children}</div>
    </div>
  );
}

function Badge({ className, children }) {
  return <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${className}`}>{children}</span>;
}

function DestinationCard({ d }) {
  return (
    <Link to={`/explore/destinations/${d._id}`}>
      <CardShell
        image={img(d.imageUrls)}
        ribbon={
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 text-white capitalize`}>
            {d.type}
          </span>
        }
      >
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3" /> {d.country}
        </p>
        <h3 className="font-bold text-slate-800 text-lg leading-tight">{d.name}</h3>
        <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 flex-1">{d.description}</p>
        {d.bestTimeToVisit?.length > 0 && (
          <p className="text-xs text-slate-400 mt-3 flex items-center gap-1.5">
            <Clock className="w-3 h-3 shrink-0" />
            <span className="truncate">Best: {d.bestTimeToVisit.slice(0, 3).join(', ')}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {d.tags?.slice(0, 3).map((t) => (
            <span key={t} className="text-[11px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{t}</span>
          ))}
        </div>
      </CardShell>
    </Link>
  );
}

function PlaceCard({ d }) {
  const catColor = CATEGORY_COLORS[d.category] || CATEGORY_COLORS.other;
  return (
    <Link to={`/explore/places/${d._id}`}>
      <CardShell
        image={img(d.imageUrls)}
        ribbon={
          <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 text-white capitalize">
            {d.category}
          </span>
        }
      >
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {d.destinationId?.name}
          </p>
          <Badge className={catColor}>{d.category}</Badge>
        </div>
        <h3 className="font-bold text-slate-800 text-base leading-snug">{d.name}</h3>
        <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 flex-1">{d.description}</p>
        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{d.visitDurationMinutes}min</span>
          {d.entryFeeRange?.max > 0 ? (
            <span className="flex items-center gap-1"><Wallet className="w-3 h-3" />Up to {formatNPR(d.entryFeeRange.max)}</span>
          ) : (
            <span className="flex items-center gap-1 text-emerald-600 font-medium"><Leaf className="w-3 h-3" />Free entry</span>
          )}
        </div>
      </CardShell>
    </Link>
  );
}

function ActivityCard({ d }) {
  const subColor = SUB_COLORS[d.subCategory] || SUB_COLORS.other;
  const difColor = DIFFICULTY_COLORS[d.difficulty] || '';
  return (
    <Link to={`/explore/activities/${d._id}`}>
      <CardShell
        image={img(d.imageUrls)}
        ribbon={
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 text-white capitalize">
              {d.subCategory?.replace('_', ' ')}
            </span>
          </div>
        }
      >
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <Badge className={difColor}>{d.difficulty}</Badge>
          <Badge className={subColor}>{d.subCategory?.replace('_', ' ')}</Badge>
        </div>
        <h3 className="font-bold text-slate-800 text-base leading-snug">{d.name}</h3>
        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
          <MapPin className="w-3 h-3" /> {d.destinationId?.name}
        </p>
        <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 flex-1">{d.description}</p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{d.durationHours}h</span>
          {d.priceRange?.min > 0 && (
            <span className="font-semibold text-slate-700">{formatNPR(d.priceRange.min)}+</span>
          )}
        </div>
      </CardShell>
    </Link>
  );
}

function AccommodationCard({ d }) {
  const starColor = STAR_COLORS[d.starRating] || STAR_COLORS[3];
  return (
    <Link to={`/explore/stays/${d._id}`}>
      <CardShell
        image={img(d.imageUrls)}
        ribbon={
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 text-white capitalize">
              {d.type}
            </span>
          </div>
        }
      >
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {d.destinationId?.name}
          </p>
          <Badge className={starColor}>
            <Star className="w-3 h-3 fill-current" /> {d.starRating}-star
          </Badge>
        </div>
        <h3 className="font-bold text-slate-800 text-base leading-snug">{d.name}</h3>
        <div className="flex flex-wrap gap-1.5 mt-2 flex-1">
          {d.amenities?.slice(0, 4).map((a) => (
            <span key={a} className="text-[11px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{a}</span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <span>{d.checkInTime} – {d.checkOutTime}</span>
          {d.priceRangePerNight?.min > 0 && (
            <span className="font-semibold text-slate-700">{formatNPR(d.priceRangePerNight.min)}<span className="font-normal text-slate-400">/night</span></span>
          )}
        </div>
      </CardShell>
    </Link>
  );
}

function RestaurantCard({ d }) {
  return (
    <Link to={`/explore/restaurants/${d._id}`}>
      <CardShell
        image={img(d.imageUrls)}
        ribbon={
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            {d.vegetarianFriendly && (
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500 text-white">🌿 Veg</span>
            )}
          </div>
        }
      >
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3" /> {d.destinationId?.name}
        </p>
        <h3 className="font-bold text-slate-800 text-base leading-snug">{d.name}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{d.cuisineType}</p>
        {d.popularDishes?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2 flex-1">
            {d.popularDishes.slice(0, 3).map((dish) => (
              <span key={dish} className="text-[11px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full">{dish}</span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
          <div className="flex gap-1 flex-wrap">
            {d.mealTypes?.map((m) => (
              <span key={m} className="bg-slate-100 px-2 py-0.5 rounded-full capitalize">{m}</span>
            ))}
          </div>
          {d.priceRange?.min > 0 && (
            <span className="font-semibold text-slate-700 shrink-0">{formatNPR(d.priceRange.min)}+</span>
          )}
        </div>
      </CardShell>
    </Link>
  );
}

function TourPackageCard({ d }) {
  const routeColor = ROUTE_COLORS[d.routeType] || '';
  const difColor = DIFFICULTY_COLORS[d.tripDifficulty] || '';
  return (
    <Link to={`/explore/packages/${d.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer md:col-span-1 block">
      <div className="relative h-52 overflow-hidden">
        <img src={img(d.imageUrls)} alt={d.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" onError={(e) => { e.target.src = FALLBACK; }} />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`${routeColor} border-0`}>{d.routeType}</Badge>
            <Badge className={`${difColor} border-0`}>{d.tripDifficulty}</Badge>
          </div>
          <h3 className="font-extrabold text-white text-lg leading-snug">{d.title}</h3>
          <p className="text-white/70 text-xs mt-0.5 flex items-center gap-1">
            <Clock className="w-3 h-3" /> {d.durationDays} days
          </p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-slate-500 text-sm line-clamp-2 mb-3">{d.summary}</p>
        {d.destinations?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {d.destinations.map((dest) => (
              <span key={dest._id} className="text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-0.5 rounded-full font-medium">
                {dest.name}
              </span>
            ))}
          </div>
        )}
        {d.highlights?.length > 0 && (
          <ul className="space-y-1 mb-3">
            {d.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="text-xs text-slate-500 flex items-start gap-1.5">
                <ChevronRight className="w-3 h-3 text-indigo-400 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{h}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wide">Budget from</p>
            <p className="font-extrabold text-slate-800">{formatUSD(d.budgetRange?.min)}</p>
          </div>
          <Link to={`/explore/packages/${d.slug}`} className="flex items-center gap-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors" onClick={e => e.stopPropagation()}>
            View details <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </Link>
  );
}

function TripCard({ d }) {
  const STATUS_COLORS = {
    planning: 'bg-slate-100 text-slate-600',
    upcoming: 'bg-sky-100 text-sky-700',
    ongoing: 'bg-emerald-100 text-emerald-700',
    completed: 'bg-violet-100 text-violet-700',
    cancelled: 'bg-red-100 text-red-700',
  };
  return (
    <CardShell
      image={d.coverImage || FALLBACK}
      ribbon={
        <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm bg-white/20 border border-white/30 text-white capitalize">
          {d.status}
        </span>
      }
    >
      <div className="flex items-center justify-between mb-1">
        <Badge className={STATUS_COLORS[d.status] || ''}>{d.status}</Badge>
        {d.budget > 0 && <span className="text-xs font-semibold text-slate-600">{formatUSD(d.budget)}</span>}
      </div>
      <h3 className="font-bold text-slate-800 text-base leading-snug">{d.title}</h3>
      <p className="text-slate-500 text-sm mt-1.5 line-clamp-2 flex-1">{d.description || 'Personal trip'}</p>
      {d.startDate && (
        <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {new Date(d.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
      )}
    </CardShell>
  );
}

/* ─── Sub-navbar ──────────────────────────────────────────── */
function SubNavbar({ activeTab, onTabChange }) {
  const scrollRef = useRef(null);
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeTab]);

  return (
    <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollRef}
          className="flex items-center gap-1 overflow-x-auto py-3 no-scrollbar"
          style={{ scrollbarWidth: 'none' }}
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={isActive ? activeRef : null}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isActive
                    ? `bg-linear-to-r ${tab.gradient} text-white shadow-md shadow-black/10`
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ─── Filter bar ──────────────────────────────────────────── */
function FilterBadge({ label, onRemove }) {
  return (
    <div className="flex items-center gap-1.5 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-medium px-3 py-1.5 rounded-full">
      {label}
      <button onClick={onRemove} className="hover:text-sky-900 transition-colors">
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}

/* ─── Main page ───────────────────────────────────────────── */
export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'destinations');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [cache, setCache] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currentTab = TABS.find((t) => t.id === activeTab);

  /* debounce search */
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  /* sync tab to URL */
  const handleTabChange = useCallback((id) => {
    setActiveTab(id);
    setSearch('');
    setSearchParams({ tab: id }, { replace: true });
  }, [setSearchParams]);

  /* fetch per tab */
  useEffect(() => {
    const cacheKey = `${activeTab}:${debouncedSearch}`;
    if (cache[cacheKey]) return;

    const fetchMap = {
      destinations: () => fetchDestinations({ search: debouncedSearch, limit: 24 }),
      places:       () => fetchPlaces({ search: debouncedSearch, limit: 24 }),
      activities:   () => fetchActivities({ search: debouncedSearch, limit: 24 }),
      stays:        () => fetchAccommodations({ search: debouncedSearch, limit: 24 }),
      restaurants:  () => fetchRestaurants({ search: debouncedSearch, limit: 24 }),
      packages:     () => fetchTourPackages({ search: debouncedSearch, limit: 24 }),
      trips:        () => Promise.resolve({ data: [] }),
    };

    const fetcher = fetchMap[activeTab];
    if (!fetcher) return;

    setLoading(true);
    setError('');
    fetcher()
      .then((res) => {
        setCache((prev) => ({ ...prev, [cacheKey]: res.data ?? [] }));
      })
      .catch(() => setError('Failed to load data. Is the server running?'))
      .finally(() => setLoading(false));
  }, [activeTab, debouncedSearch]);

  const cacheKey = `${activeTab}:${debouncedSearch}`;
  const items = cache[cacheKey] || [];

  const renderCard = (item) => {
    switch (activeTab) {
      case 'destinations': return <DestinationCard key={item._id} d={item} />;
      case 'places':       return <PlaceCard key={item._id} d={item} />;
      case 'activities':   return <ActivityCard key={item._id} d={item} />;
      case 'stays':        return <AccommodationCard key={item._id} d={item} />;
      case 'restaurants':  return <RestaurantCard key={item._id} d={item} />;
      case 'packages':     return <TourPackageCard key={item._id} d={item} />;
      case 'trips':        return <TripCard key={item._id} d={item} />;
      default:             return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Hero ── */}
      <div className="relative h-72 sm:h-80 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=85"
          alt="Nepal"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/80 via-indigo-900/60 to-sky-900/50" />

        {/* Floating blobs */}
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-sky-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-4">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            Nepal Travel Explorer
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-3">
            Explore{' '}
            <span className="bg-linear-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent">
              {currentTab?.label}
            </span>
          </h1>
          <p className="text-white/60 text-sm sm:text-base max-w-md">
            Discover the best destinations, experiences, and stays across Nepal
          </p>

          {/* Search bar */}
          <div className="relative mt-6 w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${currentTab?.label?.toLowerCase()}…`}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 backdrop-blur-sm text-slate-800 text-sm placeholder-slate-400 shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Sub-navbar ── */}
      <SubNavbar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Result info */}
        {!loading && !error && items.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-500">
              Showing <span className="font-semibold text-slate-700">{items.length}</span> {currentTab?.label?.toLowerCase()}
              {debouncedSearch && (
                <> for <span className="font-semibold text-slate-700">"{debouncedSearch}"</span></>
              )}
            </p>
            {debouncedSearch && (
              <FilterBadge label={`"${debouncedSearch}"`} onRemove={() => setSearch('')} />
            )}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-4 rounded-2xl mb-6">
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : items.length === 0
            ? <EmptyState label={currentTab?.label?.toLowerCase()} />
            : items.map(renderCard)
          }
        </div>
      </div>
    </div>
  );
}
