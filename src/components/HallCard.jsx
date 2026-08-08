import { Link } from "react-router-dom";
import { Star, MapPin, Users, Heart } from "lucide-react";
import Img from "./Img";
import Pill from "./Pill";
import { currency } from "../data/halls";

export default function HallCard({ hall, favorited = false, onToggleFavorite, compact = false }) {
  return (
    <div className="group rounded-[28px] bg-white shadow-card hover:shadow-soft transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <Img
          src={hall.cover}
          alt={hall.name}
          className="h-full w-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite?.(hall.id);
          }}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur text-forest hover:scale-105 transition-transform"
          aria-label="Save to favorites"
        >
          <Heart size={17} className={favorited ? "fill-rose text-rose" : ""} />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-forest">
          <Star size={13} className="fill-gold text-gold" />
          {hall.rating} <span className="text-ink/40 font-normal">({hall.reviews})</span>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-xl text-forest font-medium leading-snug">{hall.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/55">
            <MapPin size={14} /> {hall.location}
          </p>
        </div>

        {!compact && (
          <div className="flex flex-wrap gap-1.5">
            {hall.tags.slice(0, 3).map((t) => (
              <span key={t} className="rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest/80">
                {t}
              </span>
            ))}
          </div>
        )}

        <p className="flex items-center gap-1.5 text-sm text-ink/55">
          <Users size={14} /> {hall.capacity}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between border-t border-cream-line">
          <div>
            <p className="text-xs text-ink/45">Starting from</p>
            <p className="font-display text-lg text-forest font-medium">{currency(hall.price)}</p>
          </div>
          <Pill to={`/hall/${hall.id}`} size="sm" variant="primary">
            View Details
          </Pill>
        </div>
      </div>
    </div>
  );
}
