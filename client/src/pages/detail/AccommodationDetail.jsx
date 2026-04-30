import { useParams } from 'react-router-dom';
import { MapPin, Star, Clock, Wifi, Tag } from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchAccommodationById, fetchAccommodations } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

const TYPE_COLORS = { hotel: 'bg-sky-100 text-sky-700', resort: 'bg-violet-100 text-violet-700', guesthouse: 'bg-emerald-100 text-emerald-700', lodge: 'bg-amber-100 text-amber-700', homestay: 'bg-rose-100 text-rose-700' };

export default function AccommodationDetail() {
  const { id } = useParams();
  const { data: hotel, loading, error } = useDetailPage(fetchAccommodationById, id);

  if (loading) return <DetailSkeleton />;
  if (error || !hotel) return <DetailError message={error} />;

  const typeColor = TYPE_COLORS[hotel.type] || 'bg-slate-100 text-slate-600';

  return (
    <DetailLayout imageUrls={hotel.imageUrls} title={hotel.name} backTo="/explore?tab=stays">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${typeColor}`}>{hotel.type}</span>
              <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 flex items-center gap-1">
                {Array.from({ length: hotel.starRating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />)}
                {hotel.starRating}-star
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">{hotel.name}</h1>
            <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
              <MapPin className="w-4 h-4 text-sky-500" /> {hotel.destinationId?.name}, {hotel.destinationId?.country}
            </p>
          </div>

          {hotel.amenities?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2"><Wifi className="w-5 h-5 text-sky-500" />Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {hotel.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2.5 text-sm text-slate-700 border border-slate-100">
                    <div className="w-2 h-2 bg-sky-400 rounded-full shrink-0" />
                    {a}
                  </div>
                ))}
              </div>
            </div>
          )}

          {hotel.nearbyPlaces?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Nearby Places</h2>
              <div className="flex flex-wrap gap-2">
                {hotel.nearbyPlaces.map(p => (
                  <span key={p} className="bg-slate-100 text-slate-600 text-sm px-3 py-1.5 rounded-full flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {hotel.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag className="w-5 h-5 text-sky-500" />Tags</h2>
              <div className="flex flex-wrap gap-2">
                {hotel.tags.map(t => <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-4">
            <div className="text-center pb-4 border-b border-slate-100">
              {hotel.priceRangePerNight?.min > 0 && (
                <>
                  <p className="text-xs text-slate-400 mb-1">Per night from</p>
                  <p className="text-3xl font-extrabold text-slate-800">
                    NPR {hotel.priceRangePerNight.min?.toLocaleString()}
                  </p>
                  {hotel.priceRangePerNight.max > hotel.priceRangePerNight.min && (
                    <p className="text-xs text-slate-400">up to NPR {hotel.priceRangePerNight.max?.toLocaleString()}</p>
                  )}
                </>
              )}
            </div>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Check-in</dt>
                <dd className="font-semibold text-slate-800">{hotel.checkInTime}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500 flex items-center gap-1"><Clock className="w-3.5 h-3.5" />Check-out</dt>
                <dd className="font-semibold text-slate-800">{hotel.checkOutTime}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Type</dt>
                <dd className="font-semibold text-slate-800 capitalize">{hotel.type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Stars</dt>
                <dd className="font-semibold text-slate-800">{hotel.starRating} ★</dd>
              </div>
            </dl>
            <button className="w-full bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold py-3 rounded-xl text-sm hover:opacity-90 transition-opacity">
              Book a Room
            </button>
            {hotel.location && (
              <a href={`https://www.google.com/maps?q=${hotel.location.lat},${hotel.location.lng}`} target="_blank" rel="noopener noreferrer"
                className="block w-full text-center border border-slate-200 text-slate-600 font-medium py-2.5 rounded-xl text-sm hover:bg-slate-50 transition-colors">
                View on Map
              </a>
            )}
          </div>
        </div>
      </div>

      <SimilarItems fetcher={fetchAccommodations} currentId={id} buildLink={(h) => `/explore/stays/${h._id}`} label="Stays" />
    </DetailLayout>
  );
}
