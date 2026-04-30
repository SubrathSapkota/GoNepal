import { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  MapPin, Clock, Wallet, Tag, CheckCircle2, Mountain, Globe,
  Sparkles, ChevronDown, ChevronUp, BedDouble, Utensils,
  Zap, Star, Sun,
} from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchTourPackageBySlug, fetchTourPackages } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

const DIFF_COLORS = { easy: 'bg-emerald-100 text-emerald-700', moderate: 'bg-amber-100 text-amber-700', hard: 'bg-red-100 text-red-700' };
const ROUTE_COLORS = { tour: 'bg-sky-100 text-sky-700', trek: 'bg-amber-100 text-amber-700', mixed: 'bg-violet-100 text-violet-700' };
const ROUTE_ICONS = { tour: Globe, trek: Mountain, mixed: Sparkles };

function DayCard({ day, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-sm">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-linear-to-br from-sky-500 to-indigo-600 rounded-xl flex items-center justify-center shrink-0">
            <span className="text-white text-sm font-black">{day.dayNumber}</span>
          </div>
          <div>
            <p className="font-bold text-slate-800">Day {day.dayNumber}</p>
            {day.baseDestination && <p className="text-sm text-slate-500">{day.baseDestination}</p>}
          </div>
        </div>
        {open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-slate-100 space-y-4 pt-4">
          {/* Timeline */}
          <div className="space-y-3">
            {[
              { label: '🌅 Morning',   text: day.morningPlan },
              { label: '☀️ Afternoon', text: day.afternoonPlan },
              { label: '🌙 Evening',   text: day.eveningPlan },
            ].filter(s => s.text).map(s => (
              <div key={s.label} className="flex gap-3">
                <div className="shrink-0">
                  <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full whitespace-nowrap">{s.label}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pt-0.5">{s.text}</p>
              </div>
            ))}
          </div>

          {/* Refs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-50">
            {day.overnightStayArea && (
              <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 rounded-xl px-3 py-2">
                <BedDouble className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                Overnight: <span className="font-medium text-slate-700">{day.overnightStayArea}</span>
              </div>
            )}
            {day.hotelSuggestions?.length > 0 && (
              <div className="flex items-start gap-2 text-xs text-slate-500 bg-violet-50 rounded-xl px-3 py-2">
                <BedDouble className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-violet-700 mb-0.5">Hotels</p>
                  {day.hotelSuggestions.map(h => (
                    <p key={h._id || h}>{h.name || h}</p>
                  ))}
                </div>
              </div>
            )}
            {day.restaurantSuggestions?.length > 0 && (
              <div className="flex items-start gap-2 text-xs text-slate-500 bg-amber-50 rounded-xl px-3 py-2">
                <Utensils className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-amber-700 mb-0.5">Restaurants</p>
                  {day.restaurantSuggestions.map(r => (
                    <p key={r._id || r}>{r.name || r}</p>
                  ))}
                </div>
              </div>
            )}
            {day.activityRefs?.length > 0 && (
              <div className="flex items-start gap-2 text-xs text-slate-500 bg-emerald-50 rounded-xl px-3 py-2">
                <Zap className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-emerald-700 mb-0.5">Activities</p>
                  {day.activityRefs.map(a => (
                    <p key={a._id || a}>{a.name || a}</p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {day.travelNotes && (
            <div className="bg-sky-50 border border-sky-100 rounded-xl px-4 py-3 text-xs text-sky-700">
              <span className="font-semibold">📌 Note: </span>{day.travelNotes}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function TourPackageDetail() {
  const { slug } = useParams();
  const { data: pkg, loading, error } = useDetailPage(fetchTourPackageBySlug, slug);
  const [expandAll, setExpandAll] = useState(false);

  if (loading) return <DetailSkeleton />;
  if (error || !pkg) return <DetailError message={error} />;

  const RouteIcon = ROUTE_ICONS[pkg.routeType] || Globe;
  const routeColor = ROUTE_COLORS[pkg.routeType] || '';
  const difColor = DIFF_COLORS[pkg.tripDifficulty] || '';

  return (
    <DetailLayout imageUrls={pkg.imageUrls} title={pkg.title} backTo="/explore?tab=packages">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* ── Main ── */}
        <div className="lg:col-span-2 space-y-10">
          {/* Header */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 ${routeColor}`}>
                <RouteIcon className="w-3.5 h-3.5" />{pkg.routeType}
              </span>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${difColor}`}>{pkg.tripDifficulty}</span>
              {pkg.isGuidedOnly && (
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-100 text-rose-700">Guide Required</span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">{pkg.title}</h1>
            <p className="text-slate-500 mt-3 leading-relaxed">{pkg.summary}</p>
          </div>

          {/* Destinations */}
          {pkg.destinations?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-sky-500" /> Destinations Covered
              </h2>
              <div className="flex flex-wrap gap-2">
                {pkg.destinations.map((d, i) => (
                  <span key={d._id} className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full">
                    <span className="w-5 h-5 bg-indigo-200 rounded-full text-xs font-black flex items-center justify-center">{i + 1}</span>
                    {d.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Highlights */}
          {pkg.highlights?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-sky-500" /> Trip Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {pkg.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <p className="text-sm text-emerald-800 font-medium">{h}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Accommodation levels */}
          {pkg.accommodationLevels?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <BedDouble className="w-5 h-5 text-sky-500" /> Accommodation
              </h2>
              <div className="flex flex-wrap gap-2">
                {pkg.accommodationLevels.map(l => (
                  <span key={l} className="bg-slate-100 text-slate-700 text-sm px-4 py-1.5 rounded-full capitalize">{l}</span>
                ))}
              </div>
            </div>
          )}

          {/* Day-by-day itinerary */}
          {pkg.days?.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-extrabold text-slate-800">
                  Day-by-Day Itinerary
                  <span className="text-slate-400 font-normal text-base ml-2">({pkg.days.length} days)</span>
                </h2>
                <button
                  onClick={() => setExpandAll(v => !v)}
                  className="text-xs font-semibold text-sky-500 hover:text-sky-700 transition-colors"
                >
                  {expandAll ? 'Collapse all' : 'Expand all'}
                </button>
              </div>
              <div className="space-y-3">
                {pkg.days.map((day, i) => (
                  <DayCard key={day.dayNumber} day={day} defaultOpen={expandAll || i === 0} />
                ))}
              </div>
            </div>
          )}

          {pkg.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag className="w-5 h-5 text-sky-500" />Tags</h2>
              <div className="flex flex-wrap gap-2">
                {pkg.tags.map(t => <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        {/* ── Sidebar ── */}
        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-5">
            <div className="text-center pb-5 border-b border-slate-100">
              <p className="text-xs text-slate-400 mb-1">Budget from</p>
              <p className="text-4xl font-extrabold text-slate-800">
                ${pkg.budgetRange?.min?.toLocaleString() || '—'}
              </p>
              {pkg.budgetRange?.max > pkg.budgetRange?.min && (
                <p className="text-sm text-slate-400">up to ${pkg.budgetRange?.max?.toLocaleString()}</p>
              )}
              <p className="text-xs text-slate-400 mt-1">per person</p>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Duration</dt>
                <dd className="font-semibold text-slate-800">{pkg.durationDays} days</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Route Type</dt>
                <dd className="font-semibold text-slate-800 capitalize">{pkg.routeType}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Difficulty</dt>
                <dd className="font-semibold text-slate-800 capitalize">{pkg.tripDifficulty}</dd>
              </div>
              {pkg.bestTimeToVisit && (
                <div className="flex justify-between items-start gap-2">
                  <dt className="text-slate-500 flex items-center gap-1 shrink-0"><Sun className="w-3.5 h-3.5" />Best Time</dt>
                  <dd className="font-semibold text-slate-800 text-right text-xs">{pkg.bestTimeToVisit}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-500">Guided</dt>
                <dd className={`font-semibold ${pkg.isGuidedOnly ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {pkg.isGuidedOnly ? 'Guide required' : 'Optional'}
                </dd>
              </div>
            </dl>

            <button className="w-full bg-linear-to-r from-sky-500 to-indigo-600 text-white font-bold py-3.5 rounded-xl text-sm hover:opacity-90 transition-opacity">
              Book This Package
            </button>
            <button className="w-full border border-slate-200 text-slate-600 font-medium py-3 rounded-xl text-sm hover:bg-slate-50 transition-colors">
              Ask AI to Customize
            </button>
          </div>
        </div>
      </div>

      <SimilarItems
        fetcher={fetchTourPackages}
        currentId={pkg._id}
        buildLink={(p) => `/explore/packages/${p.slug}`}
        label="Tour Packages"
      />
    </DetailLayout>
  );
}
