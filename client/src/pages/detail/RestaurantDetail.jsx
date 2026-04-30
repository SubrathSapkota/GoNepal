import { useParams } from 'react-router-dom';
import { MapPin, Clock, Wallet, Tag, Leaf, UtensilsCrossed } from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchRestaurantById, fetchRestaurants } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

export default function RestaurantDetail() {
  const { id } = useParams();
  const { data: rest, loading, error } = useDetailPage(fetchRestaurantById, id);

  if (loading) return <DetailSkeleton />;
  if (error || !rest) return <DetailError message={error} />;

  return (
    <DetailLayout imageUrls={rest.imageUrls} title={rest.name} backTo="/explore?tab=restaurants">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {rest.vegetarianFriendly && (
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center gap-1">
                  <Leaf className="w-3.5 h-3.5" /> Vegetarian Friendly
                </span>
              )}
              {rest.cuisineType && (
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-700">{rest.cuisineType}</span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800">{rest.name}</h1>
            <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
              <MapPin className="w-4 h-4 text-sky-500" /> {rest.destinationId?.name}, {rest.destinationId?.country}
            </p>
            {rest.openingHours && (
              <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                <Clock className="w-4 h-4" /> {rest.openingHours}
              </p>
            )}
          </div>

          {rest.popularDishes?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2"><UtensilsCrossed className="w-5 h-5 text-sky-500" />Popular Dishes</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {rest.popularDishes.map(dish => (
                  <div key={dish} className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-center">
                    <p className="text-sm font-semibold text-amber-800">{dish}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {rest.mealTypes?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3">Meal Types</h2>
              <div className="flex flex-wrap gap-2">
                {rest.mealTypes.map(m => (
                  <span key={m} className="bg-slate-100 text-slate-700 text-sm font-medium px-4 py-1.5 rounded-full capitalize">{m}</span>
                ))}
              </div>
            </div>
          )}

          {rest.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Tag className="w-5 h-5 text-sky-500" />Tags</h2>
              <div className="flex flex-wrap gap-2">
                {rest.tags.map(t => <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full">{t}</span>)}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-4">
            <h3 className="font-bold text-slate-800">Info</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Cuisine</dt>
                <dd className="font-semibold text-slate-800">{rest.cuisineType || '—'}</dd>
              </div>
              {rest.openingHours && (
                <div className="flex justify-between items-start gap-2">
                  <dt className="text-slate-500 shrink-0">Hours</dt>
                  <dd className="font-medium text-slate-800 text-right text-xs">{rest.openingHours}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-500">Veg-Friendly</dt>
                <dd className={`font-semibold ${rest.vegetarianFriendly ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {rest.vegetarianFriendly ? '✓ Yes' : 'No'}
                </dd>
              </div>
              {rest.priceRange?.min > 0 && (
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-slate-400 text-xs mb-1">Price Range</p>
                  <p className="text-xl font-extrabold text-slate-800">
                    NPR {rest.priceRange.min?.toLocaleString()}
                    {rest.priceRange.max > rest.priceRange.min && ` – ${rest.priceRange.max?.toLocaleString()}`}
                  </p>
                </div>
              )}
            </dl>
            {rest.location && (
              <a href={`https://www.google.com/maps?q=${rest.location.lat},${rest.location.lng}`} target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity">
                View on Map
              </a>
            )}
          </div>
        </div>
      </div>

      <SimilarItems fetcher={fetchRestaurants} currentId={id} buildLink={(r) => `/explore/restaurants/${r._id}`} label="Restaurants" />
    </DetailLayout>
  );
}
