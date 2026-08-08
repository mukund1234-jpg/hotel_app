import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star, MapPin, Users, Heart, Share2, CheckCircle2, ImageIcon,
  CalendarDays, ArrowRight, UtensilsCrossed, Flower2, Music, Camera,
} from "lucide-react";
import Img from "../components/Img";
import Pill from "../components/Pill";
import { HALLS, SERVICES, currency } from "../data/halls";

const SVC_ICONS = { Catering: UtensilsCrossed, Decoration: Flower2, "Music & DJ": Music, Photography: Camera };

export default function HallDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const hall = HALLS.find((h) => h.id === id) || HALLS[0];
  const [fav, setFav] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 sm:py-10">
      {/* Gallery grid */}
      <div className="grid grid-cols-4 grid-rows-2 gap-3 rounded-[28px] overflow-hidden h-[300px] sm:h-[440px]">
        <button onClick={() => navigate(`/hall/${hall.id}/gallery`)} className="col-span-4 sm:col-span-2 row-span-2 relative group">
          <Img src={hall.gallery[0]} alt={hall.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </button>
        {hall.gallery.slice(1, 5).map((g, i) => (
          <button
            key={i}
            onClick={() => navigate(`/hall/${hall.id}/gallery`)}
            className={`relative hidden sm:block group overflow-hidden ${i === 3 ? "" : ""}`}
          >
            <Img src={g} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {i === 3 && (
              <span className="absolute inset-0 bg-ink/50 flex items-center justify-center gap-2 text-cream text-sm font-semibold">
                <ImageIcon size={16} /> View all photos
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-10 grid lg:grid-cols-3 gap-10">
        {/* Left column */}
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="font-display text-3xl sm:text-[40px] text-forest font-medium leading-tight">{hall.name}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-ink/60">
                <MapPin size={15} /> {hall.location}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFav((f) => !f)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-line hover:bg-forest-soft transition-colors"
              >
                <Heart size={17} className={fav ? "fill-rose text-rose" : "text-forest"} />
              </button>
              <button className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-line hover:bg-forest-soft transition-colors">
                <Share2 size={16} className="text-forest" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-forest-soft px-4 py-2 text-sm font-semibold text-forest">
              <Star size={14} className="fill-gold text-gold" /> {hall.rating} · {hall.reviews} reviews
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-forest-soft px-4 py-2 text-sm font-medium text-forest/80">
              <Users size={14} /> {hall.capacity}
            </span>
            {hall.tags.map((t) => (
              <span key={t} className="rounded-full bg-cream-deep px-4 py-2 text-sm font-medium text-ink/60">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-cream-line">
            <h2 className="font-display text-xl text-forest font-medium">About this venue</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/65">{hall.description}</p>
          </div>

          <div className="mt-8 pt-8 border-t border-cream-line">
            <h2 className="font-display text-xl text-forest font-medium">Facilities</h2>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {hall.facilities.map((f) => (
                <div key={f} className="flex items-center gap-2.5 text-sm text-ink/70">
                  <CheckCircle2 size={16} className="text-forest-3 shrink-0" /> {f}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-cream-line">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-forest font-medium">Services available</h2>
              <Pill to="/booking/services" variant="outline" size="sm" icon={ArrowRight} iconRight>
                See all add-ons
              </Pill>
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              {SERVICES.slice(0, 4).map((s) => {
                const Icon = SVC_ICONS[s.category];
                return (
                  <div key={s.category} className="flex items-center gap-3 rounded-2xl bg-forest-soft/60 p-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest shrink-0">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest">{s.category}</p>
                      <p className="text-xs text-ink/50">From {currency(s.items[0].price)} {s.items[0].unit}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-cream-line">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-forest font-medium">Availability</h2>
              <Pill to={`/hall/${hall.id}/availability`} variant="outline" size="sm" icon={CalendarDays}>
                Open calendar
              </Pill>
            </div>
            <p className="mt-3 text-sm text-ink/55">Next open date: <span className="font-medium text-forest">Sat, 14 Feb 2027</span> — evening slot available.</p>
          </div>
        </div>

        {/* Sticky booking card */}
        <div className="lg:col-span-1">
          <div className="rounded-[28px] bg-white shadow-soft p-7 lg:sticky lg:top-24">
            <p className="text-xs text-ink/45">Starting from</p>
            <p className="font-display text-3xl text-forest font-medium mt-1">
              {currency(hall.price)} <span className="text-sm font-sans font-normal text-ink/45">/ {hall.priceUnit}</span>
            </p>
            <p className="mt-1 text-sm text-ink/55">Refundable advance · Free date change once</p>

            <div className="mt-6 flex flex-col gap-3">
              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40 mb-1">Event date</span>
                <input type="date" className="w-full rounded-xl border border-cream-line px-3 py-2.5 text-sm outline-none focus:border-forest" />
              </label>
              <label className="block">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40 mb-1">Guests</span>
                <input placeholder="e.g. 300" className="w-full rounded-xl border border-cream-line px-3 py-2.5 text-sm outline-none focus:border-forest" />
              </label>
            </div>

            <Pill to={`/hall/${hall.id}/availability`} className="w-full mt-6" size="lg">
              Book Now
            </Pill>
            <Pill to={`/quotation/HB10234`} variant="outline" className="w-full mt-3" size="md">
              Request a quotation
            </Pill>

            <p className="mt-5 text-xs text-center text-ink/40">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  );
}
