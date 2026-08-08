import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import Img from "../components/Img";
import { HALLS } from "../data/halls";

const ALBUMS = ["All photos", "Interior", "Exterior", "Stage", "Dining area", "Decoration", "Parking"];

export default function Gallery() {
  const { id } = useParams();
  const hall = HALLS.find((h) => h.id === id) || HALLS[0];
  const [album, setAlbum] = useState("All photos");
  const [lightbox, setLightbox] = useState(null);

  const photos = hall.gallery.concat(hall.gallery.slice(0, 3));

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 sm:py-10">
      <Link to={`/hall/${hall.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
        <ArrowLeft size={15} /> Back to {hall.name}
      </Link>

      <h1 className="mt-4 font-display text-3xl sm:text-[38px] text-forest font-medium">Photo Gallery</h1>
      <p className="mt-2 text-ink/55">{hall.name} · {photos.length} photos</p>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {ALBUMS.map((a) => (
          <button
            key={a}
            onClick={() => setAlbum(a)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              album === a ? "bg-forest text-cream" : "bg-white text-ink/60 border border-cream-line hover:border-forest/40"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-2 sm:columns-3 gap-4 [column-fill:_balance]">
        {photos.map((p, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="mb-4 block w-full rounded-[20px] overflow-hidden shadow-card break-inside-avoid"
          >
            <Img
              src={p}
              alt={`${hall.name} photo ${i + 1}`}
              className="w-full object-cover hover:scale-[1.03] transition-transform duration-300"
              style={{ aspectRatio: i % 3 === 0 ? "4/5" : "4/3" }}
            />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-ink/90 flex items-center justify-center px-4">
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-cream/80 hover:text-cream">
            <X size={26} />
          </button>
          <button
            onClick={() => setLightbox((l) => (l - 1 + photos.length) % photos.length)}
            className="absolute left-4 sm:left-8 flex h-12 w-12 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
          >
            <ChevronLeft size={22} />
          </button>
          <Img src={photos[lightbox]} alt="" className="max-h-[80vh] max-w-full rounded-2xl object-contain" />
          <button
            onClick={() => setLightbox((l) => (l + 1) % photos.length)}
            className="absolute right-4 sm:right-8 flex h-12 w-12 items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
          >
            <ChevronRight size={22} />
          </button>
          <p className="absolute bottom-6 text-cream/60 text-sm">{lightbox + 1} / {photos.length}</p>
        </div>
      )}
    </div>
  );
}
