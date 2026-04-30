import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, Star, Users, Globe, ArrowRight, ChevronDown,
  Sparkles, Bot, SlidersHorizontal, CheckCircle2, Zap,
  BedDouble, Utensils, Package, Mountain, Clock, Wallet,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import { fetchDestinations, fetchActivities, fetchTourPackages } from '../api/explore';

/* ─── Static data ─────────────────────────────────────────── */
const STATS = [
  { icon: MapPin,   value: '6',    label: 'Destinations', suffix: '' },
  { icon: Zap,      value: '6',    label: 'Activities',   suffix: '' },
  { icon: BedDouble,value: '6',    label: 'Stays',        suffix: '' },
  { icon: Star,     value: '4.9',  label: 'Avg. Rating',  suffix: '' },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: SlidersHorizontal,
    title: 'Set Your Preferences',
    desc: 'Tell us your budget, travel style, and preferred destinations in Nepal. Takes less than 2 minutes.',
    color: 'from-sky-500 to-blue-600',
  },
  {
    step: '02',
    icon: Bot,
    title: 'AI Crafts Your Plan',
    desc: 'Our AI reads your preferences and builds a day-by-day Nepal itinerary with hotels, restaurants, and activities.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    step: '03',
    icon: Mountain,
    title: 'Explore Nepal',
    desc: 'Follow your personalized itinerary, discover hidden gems, and create memories that last a lifetime.',
    color: 'from-emerald-500 to-teal-600',
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Olivia Chen',
    location: 'San Francisco, USA',
    avatar: 'https://i.pravatar.cc/80?img=9',
    text: 'The AI itinerary planner is magic. Within minutes I had a full 10-day Nepal trip — trekking, wildlife safari, and cultural highlights all perfectly balanced.',
    rating: 5,
    trip: 'ABC Trek + Chitwan, 10 days',
  },
  {
    id: 2,
    name: 'Lucas Weber',
    location: 'Munich, Germany',
    avatar: 'https://i.pravatar.cc/80?img=15',
    text: 'Went to Mustang on a recommendation from this app. Nobody else was there. The views were absolutely unreal. Best travel decision of my life.',
    rating: 5,
    trip: 'Mustang Explorer, 8 days',
  },
  {
    id: 3,
    name: 'Meera Nair',
    location: 'Mumbai, India',
    avatar: 'https://i.pravatar.cc/80?img=20',
    text: 'Perfect for Nepal first-timers. The app knew exactly which restaurants in Pokhara to recommend, and the hotel suggestions were spot on for our budget.',
    rating: 5,
    trip: 'Kathmandu & Pokhara, 7 days',
  },
];

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80';
const heroImg = (urls) => (urls?.length ? urls[0] : FALLBACK_IMG);

const TYPE_COLORS = {
  city:   'bg-blue-500/20 text-white border-blue-400/30',
  region: 'bg-teal-500/20 text-white border-teal-400/30',
  trek:   'bg-amber-500/20 text-white border-amber-400/30',
  route:  'bg-violet-500/20 text-white border-violet-400/30',
};

const DIFF_COLORS = {
  easy:     'bg-emerald-100 text-emerald-700',
  moderate: 'bg-amber-100 text-amber-700',
  hard:     'bg-red-100 text-red-700',
};

const SUB_LABELS = {
  short_trek: 'Trekking', helicopter_ride: 'Helicopter', wildlife_tour: 'Wildlife',
  rafting: 'Rafting', adventure: 'Adventure', photography: 'Photography', other: 'Activity',
};

/* ─── Skeletons ───────────────────────────────────────────── */
function DestSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 animate-pulse">
      <div className="h-52 bg-slate-200" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 bg-slate-200 rounded-full w-1/4" />
        <div className="h-5 bg-slate-200 rounded-full w-2/3" />
        <div className="h-3 bg-slate-200 rounded-full w-full" />
        <div className="flex gap-2 pt-1">
          <div className="h-4 bg-slate-200 rounded-full w-12" />
          <div className="h-4 bg-slate-200 rounded-full w-16" />
        </div>
      </div>
    </div>
  );
}

function ActivitySkeleton() {
  return (
    <div className="w-72 shrink-0 bg-white rounded-2xl overflow-hidden border border-slate-100 animate-pulse">
      <div className="h-44 bg-slate-200" />
      <div className="p-4 space-y-2">
        <div className="h-3 bg-slate-200 rounded-full w-1/3" />
        <div className="h-5 bg-slate-200 rounded-full w-3/4" />
        <div className="h-3 bg-slate-200 rounded-full w-1/2" />
      </div>
    </div>
  );
}

/* ─── Section header ──────────────────────────────────────── */
function SectionHeader({ eyebrow, title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <p className="text-sky-500 font-semibold text-xs uppercase tracking-widest mb-2">{eyebrow}</p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">{title}</h2>
        {subtitle && <p className="text-slate-500 mt-2 max-w-lg text-sm sm:text-base">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ─── 1. Hero ─────────────────────────────────────────────── */
function HeroSection() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const POPULAR = ['Kathmandu', 'Pokhara', 'Chitwan', 'ABC Trek', 'Mustang'];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?tab=destinations${query ? `&q=${query}` : ''}`);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Photo background */}
      <img
        src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1800&q=90"
        alt="Nepal mountains"
        className="absolute inset-0 w-full h-full object-cover scale-105"
        loading="eager"
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-900/85 via-indigo-950/65 to-sky-950/50" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900/70 via-transparent to-transparent" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs font-semibold px-5 py-2.5 rounded-full mb-8 shadow-lg">
          <Bot className="w-3.5 h-3.5 text-sky-300" />
          AI-Powered Nepal Travel Planner
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
          Discover the Soul{' '}
          <span className="block bg-linear-to-r from-sky-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
            of Nepal
          </span>
        </h1>

        <p className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Temples, treks, tigers and peaks — your personalized AI itinerary for the adventure of a lifetime.
        </p>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="max-w-2xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-black/30 p-2 flex flex-col sm:flex-row gap-2 mb-7"
        >
          <div className="flex-1 flex items-center gap-3 px-4 py-2">
            <MapPin className="w-4.5 h-4.5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Where in Nepal? Pokhara, Chitwan…"
              className="w-full text-slate-700 placeholder-slate-400 text-sm outline-none bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold text-sm px-7 py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md shrink-0"
          >
            <Search className="w-4 h-4" />
            Explore
          </button>
        </form>

        {/* Popular chips */}
        <div className="flex flex-wrap justify-center gap-2">
          <span className="text-white/40 text-xs self-center">Popular:</span>
          {POPULAR.map((d) => (
            <Link
              key={d}
              to={`/explore?tab=destinations`}
              className="text-white/75 hover:text-white bg-white/10 hover:bg-white/20 border border-white/15 hover:border-white/30 px-4 py-1.5 rounded-full text-xs font-medium transition-all"
            >
              {d}
            </Link>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-1.5 text-white/30 animate-bounce">
          <span className="text-[11px] tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}

/* ─── 2. Stats ────────────────────────────────────────────── */
function StatsSection({ counts }) {
  const display = counts || STATS;
  return (
    <section className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {display.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
              <div className="w-12 h-12 bg-linear-to-br from-sky-50 to-indigo-100 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-sky-500" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-800 tabular-nums">{value}+</div>
                <div className="text-sm text-slate-500">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 3. Destinations ─────────────────────────────────────── */
function DestinationsSection({ items, loading }) {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Top Picks"
          title="Nepal's Finest Destinations"
          subtitle="From ancient temples to high Himalayan treks — find your perfect corner of Nepal."
          action={
            <Link
              to="/explore?tab=destinations"
              className="flex items-center gap-1.5 text-sky-500 hover:text-sky-600 font-semibold text-sm transition-colors shrink-0"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <DestSkeleton key={i} />)
            : items.map((d) => <DestCard key={d._id} d={d} />)
          }
        </div>
      </div>
    </section>
  );
}

function DestCard({ d }) {
  const typeColor = TYPE_COLORS[d.type] || TYPE_COLORS.city;
  return (
    <Link
      to="/explore?tab=destinations"
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="relative h-52 overflow-hidden shrink-0">
        <img
          src={heroImg(d.imageUrls)}
          alt={d.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.src = FALLBACK_IMG; }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
        <span className={`absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm capitalize ${typeColor}`}>
          {d.type}
        </span>
        {d.difficultyLevel && (
          <span className={`absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full ${DIFF_COLORS[d.difficultyLevel]}`}>
            {d.difficultyLevel}
          </span>
        )}
        <div className="absolute bottom-3 left-3">
          <h3 className="text-white font-extrabold text-xl leading-tight drop-shadow-lg">{d.name}</h3>
          <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3" /> {d.country}
          </p>
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-slate-500 text-sm line-clamp-2 flex-1">{d.description}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          {d.bestTimeToVisit?.length > 0 && (
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {d.bestTimeToVisit.slice(0, 2).join(', ')}
            </p>
          )}
          <span className="flex items-center gap-1 text-sky-500 text-xs font-semibold ml-auto group-hover:gap-2 transition-all">
            Explore <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── 4. Activities ───────────────────────────────────────── */
function ActivitiesSection({ items, loading }) {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 310, behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experiences"
          title="Top Activities in Nepal"
          subtitle="Paraglide over Phewa Lake, raft down the Trishuli, or trek to Annapurna Base Camp."
          action={
            <div className="flex items-center gap-3">
              <Link
                to="/explore?tab=activities"
                className="flex items-center gap-1.5 text-sky-500 hover:text-sky-600 font-semibold text-sm transition-colors shrink-0"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="hidden sm:flex gap-1">
                <button onClick={() => scroll(-1)} className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <button onClick={() => scroll(1)} className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            </div>
          }
        />
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 no-scrollbar"
          style={{ scrollbarWidth: 'none' }}
        >
          {loading
            ? Array.from({ length: 5 }).map((_, i) => <ActivitySkeleton key={i} />)
            : items.map((a) => <ActivityCard key={a._id} a={a} />)
          }
        </div>
      </div>
    </section>
  );
}

function ActivityCard({ a }) {
  const difColor = DIFF_COLORS[a.difficulty] || '';
  return (
    <Link
      to="/explore?tab=activities"
      className="w-72 shrink-0 group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={heroImg(a.imageUrls)}
          alt={a.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
          onError={(e) => { e.target.src = FALLBACK_IMG; }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/20 border border-white/30 text-white backdrop-blur-sm">
          {SUB_LABELS[a.subCategory] || 'Activity'}
        </span>
        <span className={`absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full ${difColor}`}>
          {a.difficulty}
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
          <MapPin className="w-3 h-3" /> {a.destinationId?.name}
        </p>
        <h3 className="font-bold text-slate-800 leading-snug line-clamp-2">{a.name}</h3>
        <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{a.durationHours}h</span>
          {a.priceRange?.min > 0 && (
            <span className="font-semibold text-slate-700">NPR {a.priceRange.min.toLocaleString()}+</span>
          )}
        </div>
      </div>
    </Link>
  );
}

/* ─── 5. Tour Packages ────────────────────────────────────── */
function PackagesSection({ items, loading }) {
  const ROUTE_ICONS = { tour: Globe, trek: Mountain, mixed: Sparkles };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curated Packages"
          title="Ready-Made Nepal Itineraries"
          subtitle="Expertly crafted multi-day packages — all logistics handled, just pack your bags."
          action={
            <Link
              to="/explore?tab=packages"
              className="flex items-center gap-1.5 text-sky-500 hover:text-sky-600 font-semibold text-sm transition-colors shrink-0"
            >
              All packages <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {loading
            ? [0, 1].map((i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-100 animate-pulse">
                  <div className="h-56 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 bg-slate-200 rounded-full w-1/4" />
                    <div className="h-6 bg-slate-200 rounded-full w-3/4" />
                    <div className="h-3 bg-slate-200 rounded-full w-full" />
                    <div className="h-3 bg-slate-200 rounded-full w-2/3" />
                  </div>
                </div>
              ))
            : items.slice(0, 2).map((pkg) => {
                const RouteIcon = ROUTE_ICONS[pkg.routeType] || Package;
                const difColor = DIFF_COLORS[pkg.tripDifficulty] || '';
                return (
                  <Link
                    key={pkg._id}
                    to="/explore?tab=packages"
                    className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={heroImg(pkg.imageUrls)}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => { e.target.src = FALLBACK_IMG; }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/20 border border-white/30 text-white backdrop-blur-sm capitalize flex items-center gap-1`}>
                            <RouteIcon className="w-3 h-3" /> {pkg.routeType}
                          </span>
                          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${difColor}`}>
                            {pkg.tripDifficulty}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-white text-lg leading-snug">{pkg.title}</h3>
                        <p className="text-white/60 text-xs mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {pkg.durationDays} days
                        </p>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-slate-500 text-sm line-clamp-2 mb-4">{pkg.summary}</p>
                      {pkg.destinations?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {pkg.destinations.map((dest) => (
                            <span key={dest._id} className="text-[11px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-0.5 rounded-full font-medium">
                              {dest.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <ul className="space-y-1.5 mb-5">
                        {pkg.highlights?.slice(0, 3).map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-500">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase tracking-wider">From</p>
                          <p className="font-extrabold text-slate-800 text-lg">
                            ${pkg.budgetRange?.min?.toLocaleString() || '—'}
                            <span className="text-xs font-normal text-slate-400 ml-1">/ person</span>
                          </p>
                        </div>
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-colors">
                          View details <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })
          }
        </div>
      </div>
    </section>
  );
}

/* ─── 6. How It Works ─────────────────────────────────────── */
function HowItWorksSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-linear-to-bl from-sky-50 to-transparent rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-linear-to-tr from-indigo-50 to-transparent rounded-full" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-xs uppercase tracking-widest mb-2">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800">
            Your Nepal Trip in 3 Steps
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm sm:text-base">
            From zero to a fully personalised Nepal itinerary in under 5 minutes, powered by AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />

          {HOW_IT_WORKS.map((step, idx) => (
            <div key={step.step} className="relative flex flex-col items-center text-center group">
              <div className={`w-20 h-20 bg-linear-to-br ${step.color} rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-black/10 group-hover:scale-110 transition-transform`}>
                <step.icon className="w-9 h-9 text-white" />
              </div>
              <span className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-7 h-7 bg-slate-800 text-white text-[11px] font-black rounded-full flex items-center justify-center">
                {idx + 1}
              </span>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg hover:opacity-95 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Start Planning for Free
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── 7. Testimonials ─────────────────────────────────────── */
function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Photo background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=75"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-slate-900/88" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-sky-400 font-semibold text-xs uppercase tracking-widest mb-2">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Loved by Nepal Explorers
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-sky-500/40"
                />
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.location}</p>
                </div>
                <div className="ml-auto text-right shrink-0">
                  <p className="text-sky-400 text-[11px] font-medium leading-tight">{t.trip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 8. CTA ──────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-linear-to-br from-sky-500 via-indigo-600 to-violet-600 rounded-3xl p-12 sm:p-16 overflow-hidden shadow-2xl text-center">
          {/* Decorative blobs */}
          <div className="absolute -top-16 -right-16 w-56 h-56 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full blur-2xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <Bot className="w-3.5 h-3.5" />
              AI-Powered Trip Planning
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Ready to Explore Nepal?
            </h2>
            <p className="text-white/75 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Set your preferences, let our AI build your itinerary, and start your Himalayan adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 font-bold px-8 py-4 rounded-xl hover:bg-indigo-50 transition-colors shadow-xl"
              >
                <Sparkles className="w-4 h-4" />
                Plan My Trip — Free
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors"
              >
                <Globe className="w-4 h-4" />
                Browse Explore
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Main export ─────────────────────────────────────────── */
export default function Home() {
  const [destinations, setDestinations] = useState([]);
  const [activities, setActivities] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loadingDest, setLoadingDest] = useState(true);
  const [loadingAct, setLoadingAct] = useState(true);
  const [loadingPkg, setLoadingPkg] = useState(true);

  useEffect(() => {
    fetchDestinations({ limit: 6 })
      .then((r) => setDestinations(r.data ?? []))
      .catch(() => {})
      .finally(() => setLoadingDest(false));

    fetchActivities({ limit: 6 })
      .then((r) => setActivities(r.data ?? []))
      .catch(() => {})
      .finally(() => setLoadingAct(false));

    fetchTourPackages({ limit: 2 })
      .then((r) => setPackages(r.data ?? []))
      .catch(() => {})
      .finally(() => setLoadingPkg(false));
  }, []);

  /* dynamic stats from fetched data */
  const stats = [
    { icon: MapPin,    value: destinations.length || STATS[0].value, label: 'Destinations' },
    { icon: Zap,       value: activities.length    || STATS[1].value, label: 'Activities' },
    { icon: BedDouble, value: '6',                                    label: 'Stays' },
    { icon: Utensils,  value: '5',                                    label: 'Restaurants' },
  ];

  return (
    <>
      <HeroSection />
      <StatsSection counts={stats} />
      <DestinationsSection items={destinations} loading={loadingDest} />
      <ActivitiesSection items={activities} loading={loadingAct} />
      <PackagesSection items={packages} loading={loadingPkg} />
      <HowItWorksSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
