import { useParams } from 'react-router-dom';
import { MapPin, Clock, Tag, Mountain, Globe } from 'lucide-react';
import { useDetailPage } from '../../hooks/useDetailPage';
import { fetchDestinationById, fetchDestinations } from '../../api/explore';
import DetailLayout, { DetailSkeleton, DetailError } from '../../components/detail/DetailLayout';
import SimilarItems from '../../components/detail/SimilarItems';

const TYPE_COLORS = { city: 'bg-blue-100 text-blue-700', region: 'bg-teal-100 text-teal-700', trek: 'bg-amber-100 text-amber-700', route: 'bg-violet-100 text-violet-700' };
const DIFF_COLORS = { easy: 'bg-emerald-100 text-emerald-700', moderate: 'bg-amber-100 text-amber-700', hard: 'bg-red-100 text-red-700' };

function Badge({ className, children }) {
  return <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${className}`}>{children}</span>;
}

export default function DestinationDetail() {
  const { id } = useParams();
  const { data: dest, loading, error } = useDetailPage(fetchDestinationById, id);

  if (loading) return <DetailSkeleton />;
  if (error || !dest) return <DetailError message={error} />;

  return (
    <DetailLayout imageUrls={dest.imageUrls} title={dest.name} backTo="/explore?tab=destinations">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ── Main ── */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className={TYPE_COLORS[dest.type] || 'bg-slate-100 text-slate-600'}><Globe className="w-3 h-3" />{dest.type}</Badge>
              {dest.difficultyLevel && <Badge className={DIFF_COLORS[dest.difficultyLevel] || ''}><Mountain className="w-3 h-3" />{dest.difficultyLevel}</Badge>}
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 leading-tight">{dest.name}</h1>
            <p className="flex items-center gap-1.5 text-slate-500 text-sm mt-2">
              <MapPin className="w-4 h-4 text-sky-500" />
              {dest.stateProvince ? `${dest.stateProvince}, ` : ''}{dest.country}
            </p>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-3">About {dest.name}</h2>
            <p className="text-slate-600 leading-relaxed">{dest.description}</p>
          </div>

          {/* Best Time */}
          {dest.bestTimeToVisit?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-500" /> Best Time to Visit
              </h2>
              <div className="flex flex-wrap gap-2">
                {dest.bestTimeToVisit.map(m => (
                  <span key={m} className="bg-sky-50 text-sky-700 border border-sky-100 text-sm font-medium px-4 py-1.5 rounded-full">{m}</span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {dest.tags?.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Tag className="w-5 h-5 text-sky-500" /> Tags
              </h2>
              <div className="flex flex-wrap gap-2">
                {dest.tags.map(t => (
                  <span key={t} className="bg-slate-100 text-slate-600 text-sm px-3 py-1 rounded-full capitalize">{t}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── Sidebar ── */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sticky top-24 space-y-5">
            <h3 className="font-bold text-slate-800 text-base">Quick Facts</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Type</dt>
                <dd className="font-semibold text-slate-800 capitalize">{dest.type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Country</dt>
                <dd className="font-semibold text-slate-800">{dest.country}</dd>
              </div>
              {dest.stateProvince && (
                <div className="flex justify-between">
                  <dt className="text-slate-500">Province</dt>
                  <dd className="font-semibold text-slate-800">{dest.stateProvince}</dd>
                </div>
              )}
              {dest.difficultyLevel && (
                <div className="flex justify-between">
                  <dt className="text-slate-500">Difficulty</dt>
                  <dd className="font-semibold text-slate-800 capitalize">{dest.difficultyLevel}</dd>
                </div>
              )}
              {dest.geoCenter && (
                <div className="flex justify-between">
                  <dt className="text-slate-500">Coordinates</dt>
                  <dd className="font-semibold text-slate-800 text-xs">{dest.geoCenter.lat.toFixed(4)}, {dest.geoCenter.lng.toFixed(4)}</dd>
                </div>
              )}
            </dl>
            {dest.geoCenter && (
              <a
                href={`https://www.google.com/maps?q=${dest.geoCenter.lat},${dest.geoCenter.lng}`}
                target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-linear-to-r from-sky-500 to-indigo-600 text-white font-semibold py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity"
              >
                View on Map
              </a>
            )}
          </div>
        </div>
      </div>

      <SimilarItems
        fetcher={fetchDestinations}
        currentId={id}
        buildLink={(d) => `/explore/destinations/${d._id}`}
        label="Destinations"
      />
    </DetailLayout>
  );
}
