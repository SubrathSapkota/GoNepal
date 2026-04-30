import { useParams } from 'react-router-dom';
import { MapPin, Clock, Wallet, Tag, Star, Leaf } from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchPlaceById, fetchPlaces } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

const CAT_COLORS = { heritage: 'bg-amber-100 text-amber-700', religious: 'bg-rose-100 text-rose-700', lake: 'bg-sky-100 text-sky-700', viewpoint: 'bg-violet-100 text-violet-700', museum: 'bg-indigo-100 text-indigo-700', park: 'bg-emerald-100 text-emerald-700', market: 'bg-orange-100 text-orange-700', other: 'bg-slate-100 text-slate-600' };

export default function PlaceDetail() {
  const { id } = useParams();
  const { data: place, loading, error } = useDetailPage(fetchPlaceById, id);

  if (loading) return <DetailSkeleton />;
  if (error || !place) return <DetailError message={error} />;

  const freeEntry = !place.entryFeeRange?.max || place.entryFeeRange.max === 0;
  const catColor = CAT_COLORS[place.category] || CAT_COLORS.other;

  return (
    <DetailLayout imageUrls={place.imageUrls} title={place.name} backTo="/explore?tab=places">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <span className={`inline-flex text-xs font-semibold px-3 py-1.5 rounded-full mb-3 capitalize ${catColor}`}>{place.category}</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">{place.name}</h1>
            <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
              <MapPin className="w-4 h-4 text-sky-500" />
              {place.destinationId?.name}, {place.destinationId?.country}
            </p>
            {place.nearbyArea && <p className="text-xs text-slate-400 mt-1">Near: {place.nearbyArea}</p>}
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-3">About this place</h2>
            <p className="text-slate-600 leading-relaxed">{place.description}</p>
          </div>

          {place.bestTimeToVisit && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2"><Clock className="w-5 h-5 text-sky-500" />Best Time</h2>
              <p className="text-slate-600 text-sm">{place.bestTimeToVisit}</p>
            </div>
          )}

          {place.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag className="w-5 h-5 text-sky-500" />Tags</h2>
              <div className="flex flex-wrap gap-2">
                {place.tags.map(t => <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-4">
            <h3 className="font-bold text-slate-800">Visit Info</h3>
            <dl className="space-y-3 text-sm">
              {place.openHours && (
                <div className="flex justify-between items-start gap-2">
                  <dt className="text-slate-500 shrink-0">Hours</dt>
                  <dd className="font-medium text-slate-800 text-right">{place.openHours}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-500">Duration</dt>
                <dd className="font-medium text-slate-800">{place.visitDurationMinutes} min</dd>
              </div>
              <div className="flex justify-between items-center">
                <dt className="text-slate-500">Entry Fee</dt>
                {freeEntry
                  ? <dd className="font-semibold text-emerald-600 flex items-center gap-1"><Leaf className="w-3.5 h-3.5" />Free</dd>
                  : <dd className="font-medium text-slate-800">Up to NPR {place.entryFeeRange.max?.toLocaleString()}</dd>
                }
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Category</dt>
                <dd className="font-medium text-slate-800 capitalize">{place.category}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Priority</dt>
                <dd className="flex items-center gap-1 font-medium text-slate-800">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {place.priorityScore}/100
                </dd>
              </div>
            </dl>
            {place.location && (
              <a href={`https://www.google.com/maps?q=${place.location.lat},${place.location.lng}`} target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity">
                Get Directions
              </a>
            )}
          </div>
        </div>
      </div>

      <SimilarItems fetcher={fetchPlaces} currentId={id} buildLink={(p) => `/explore/places/${p._id}`} label="Places" />
    </DetailLayout>
  );
}
