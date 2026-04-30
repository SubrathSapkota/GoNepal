import { useParams } from 'react-router-dom';
import { MapPin, Clock, Wallet, Tag, Users, Sun } from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchActivityById, fetchActivities } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

const DIFF_COLORS = { easy: 'bg-emerald-100 text-emerald-700', moderate: 'bg-amber-100 text-amber-700', hard: 'bg-red-100 text-red-700' };
const SUB_COLORS = { short_trek: 'bg-amber-100 text-amber-700', helicopter_ride: 'bg-sky-100 text-sky-700', wildlife_tour: 'bg-emerald-100 text-emerald-700', rafting: 'bg-blue-100 text-blue-700', adventure: 'bg-orange-100 text-orange-700', photography: 'bg-violet-100 text-violet-700', other: 'bg-slate-100 text-slate-600' };
const SUB_LABELS = { short_trek: 'Trekking', helicopter_ride: 'Helicopter Ride', wildlife_tour: 'Wildlife Tour', rafting: 'Rafting', adventure: 'Adventure', photography: 'Photography', other: 'Activity' };

export default function ActivityDetail() {
  const { id } = useParams();
  const { data: act, loading, error } = useDetailPage(fetchActivityById, id);

  if (loading) return <DetailSkeleton />;
  if (error || !act) return <DetailError message={error} />;

  return (
    <DetailLayout imageUrls={act.imageUrls} title={act.name} backTo="/explore?tab=activities">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${SUB_COLORS[act.subCategory] || ''}`}>{SUB_LABELS[act.subCategory] || 'Activity'}</span>
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${DIFF_COLORS[act.difficulty] || ''}`}>{act.difficulty}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">{act.name}</h1>
            <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
              <MapPin className="w-4 h-4 text-sky-500" /> {act.destinationId?.name}, {act.destinationId?.country}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-3">About this activity</h2>
            <p className="text-slate-600 leading-relaxed">{act.description}</p>
          </div>

          {act.suitableFor?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Users className="w-5 h-5 text-sky-500" />Suitable For</h2>
              <div className="flex flex-wrap gap-2">
                {act.suitableFor.map(s => <span key={s} className="bg-sky-50 text-sky-700 border border-sky-100 text-sm px-4 py-1.5 rounded-full capitalize">{s}</span>)}
              </div>
            </div>
          )}

          {act.bestSeason && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2"><Sun className="w-5 h-5 text-sky-500" />Best Season</h2>
              <p className="text-slate-600 text-sm">{act.bestSeason}</p>
            </div>
          )}

          {act.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag className="w-5 h-5 text-sky-500" />Tags</h2>
              <div className="flex flex-wrap gap-2">
                {act.tags.map(t => <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-4">
            <h3 className="font-bold text-slate-800">Activity Details</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Duration</dt>
                <dd className="font-semibold text-slate-800">{act.durationHours}h</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Difficulty</dt>
                <dd className="font-semibold text-slate-800 capitalize">{act.difficulty}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Type</dt>
                <dd className="font-semibold text-slate-800">{SUB_LABELS[act.subCategory]}</dd>
              </div>
              {act.priceRange?.min > 0 && (
                <>
                  <div className="border-t border-slate-100 pt-3">
                    <p className="text-slate-400 text-xs mb-1">Price Range</p>
                    <p className="text-2xl font-extrabold text-slate-800">
                      NPR {act.priceRange.min?.toLocaleString()}
                      {act.priceRange.max > act.priceRange.min && ` – ${act.priceRange.max?.toLocaleString()}`}
                    </p>
                  </div>
                </>
              )}
            </dl>
            <button className="w-full bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity">
              Book This Activity
            </button>
          </div>
        </div>
      </div>

      <SimilarItems fetcher={fetchActivities} currentId={id} buildLink={(a) => `/explore/activities/${a._id}`} label="Activities" />
    </DetailLayout>
  );
}
