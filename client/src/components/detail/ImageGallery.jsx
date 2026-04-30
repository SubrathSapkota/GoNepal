import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';

const FALLBACK = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80';

function safe(urls) {
  const list = (urls || []).filter(Boolean);
  return list.length ? list.slice(0, 4) : [FALLBACK];
}

export default function ImageGallery({ imageUrls, title }) {
  const images = safe(imageUrls);
  const [lightbox, setLightbox] = useState(null); // index

  const prev = () => setLightbox((i) => (i - 1 + images.length) % images.length);
  const next = () => setLightbox((i) => (i + 1) % images.length);

  return (
    <>
      {/* ── Gallery grid ── */}
      <div className="relative w-full h-72 sm:h-96 lg:h-[480px] overflow-hidden rounded-none lg:rounded-2xl bg-slate-200">
        {images.length === 1 && (
          <img
            src={images[0]}
            alt={title}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => setLightbox(0)}
            onError={(e) => { e.target.src = FALLBACK; }}
          />
        )}

        {images.length === 2 && (
          <div className="grid grid-cols-2 h-full gap-1">
            {images.map((img, i) => (
              <img key={i} src={img} alt={`${title} ${i + 1}`}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => setLightbox(i)}
                onError={(e) => { e.target.src = FALLBACK; }}
              />
            ))}
          </div>
        )}

        {images.length === 3 && (
          <div className="grid grid-cols-3 h-full gap-1">
            <img src={images[0]} alt={title}
              className="col-span-2 h-full object-cover cursor-pointer"
              onClick={() => setLightbox(0)}
              onError={(e) => { e.target.src = FALLBACK; }}
            />
            <div className="flex flex-col gap-1">
              {images.slice(1).map((img, i) => (
                <img key={i} src={img} alt={`${title} ${i + 2}`}
                  className="flex-1 w-full object-cover cursor-pointer"
                  onClick={() => setLightbox(i + 1)}
                  onError={(e) => { e.target.src = FALLBACK; }}
                />
              ))}
            </div>
          </div>
        )}

        {images.length >= 4 && (
          <div className="grid grid-cols-4 grid-rows-2 h-full gap-1">
            <img src={images[0]} alt={title}
              className="col-span-2 row-span-2 h-full object-cover cursor-pointer"
              onClick={() => setLightbox(0)}
              onError={(e) => { e.target.src = FALLBACK; }}
            />
            {images.slice(1, 4).map((img, i) => (
              <div key={i} className="relative overflow-hidden">
                <img src={img} alt={`${title} ${i + 2}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setLightbox(i + 1)}
                  onError={(e) => { e.target.src = FALLBACK; }}
                />
                {i === 2 && images.length > 4 && (
                  <div
                    className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer"
                    onClick={() => setLightbox(3)}
                  >
                    <span className="text-white font-bold text-xl">+{images.length - 4}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Expand button */}
        <button
          onClick={() => setLightbox(0)}
          className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 hover:bg-white shadow-md transition-all"
        >
          <Expand className="w-3.5 h-3.5" />
          View all photos
        </button>
      </div>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <img
            src={images[lightbox]}
            alt={title}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
            onError={(e) => { e.target.src = FALLBACK; }}
          />

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                className={`w-2 h-2 rounded-full transition-all ${i === lightbox ? 'bg-white w-5' : 'bg-white/40'}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
