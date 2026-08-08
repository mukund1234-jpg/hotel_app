import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapPin, CalendarDays, Users, Search, Star, ArrowRight,
  Gem, GlassWater, HeartHandshake, Cake, Heart, Briefcase,
  UtensilsCrossed, Flower2, Music, Camera, ShieldCheck, Quote,
} from "lucide-react";
import Img from "../components/Img";
import Pill from "../components/Pill";
import HallCard from "../components/HallCard";
import SectionHeading from "../components/SectionHeading";
import { HALLS, PHOTOS, CATEGORIES, TESTIMONIALS } from "../data/halls";

const ICONS = { Gem, GlassWater, HeartHandshake, Cake, Heart, Briefcase };
const SERVICE_ICONS = [
  { icon: UtensilsCrossed, label: "Catering", desc: "Curated multi-cuisine menus from trusted kitchens" },
  { icon: Flower2, label: "Decoration", desc: "Floral, thematic and minimalist styling teams" },
  { icon: Music, label: "Music & DJ", desc: "Live bands and DJs for every celebration" },
  { icon: Camera, label: "Photography", desc: "Cinematic photo and video coverage" },
];

export default function Home() {
  const navigate = useNavigate();
  const [favs, setFavs] = useState([]);
  const [location, setLocation] = useState("Mumbai, Maharashtra");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");

  const toggleFav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/search");
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-8 sm:pt-12">
          <div className="relative rounded-[32px] overflow-hidden h-[560px] sm:h-[640px]">
            <Img src={PHOTOS.heroHome} alt="Elegant banquet hall decorated for a wedding reception" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10" />

            <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-16">
              <p className="text-gold-light text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4">
                Halls for every celebration
              </p>
              <h1 className="font-display text-cream text-[40px] sm:text-[64px] leading-[1.05] font-medium max-w-2xl">
                Find the Perfect Hall for Your Event
              </h1>
              <p className="mt-5 text-cream/80 text-base sm:text-lg max-w-lg">
                Compare premium banquet halls, check live availability and book in minutes — for weddings, receptions and every occasion worth celebrating.
              </p>
            </div>
          </div>

          {/* Search card overlapping hero */}
          <form
            onSubmit={handleSearch}
            className="relative -mt-14 sm:-mt-16 mx-auto max-w-4xl bg-white rounded-[26px] shadow-soft p-3 sm:p-3.5 flex flex-col sm:flex-row items-stretch gap-2"
          >
            <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60 transition-colors">
              <MapPin size={18} className="text-gold shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Location</span>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent text-[15px] text-ink outline-none"
                  placeholder="City or neighbourhood"
                />
              </div>
            </label>
            <div className="hidden sm:block w-px bg-cream-line my-2" />
            <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60 transition-colors">
              <CalendarDays size={18} className="text-gold shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Event date</span>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-[15px] text-ink outline-none"
                />
              </div>
            </label>
            <div className="hidden sm:block w-px bg-cream-line my-2" />
            <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60 transition-colors">
              <Users size={18} className="text-gold shrink-0" />
              <div className="flex-1 min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Guests</span>
                <input
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-[15px] text-ink outline-none"
                  placeholder="e.g. 300"
                />
              </div>
            </label>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-2xl sm:rounded-full bg-forest text-cream px-7 py-4 font-semibold hover:bg-forest-2 transition-colors shrink-0"
            >
              <Search size={17} /> Search Halls
            </button>
          </form>
        </div>
      </section>

      {/* Trust strip */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-16 sm:mt-24">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            ["1,200+", "Verified venues"],
            ["48,000+", "Events booked"],
            ["4.8/5", "Average rating"],
            ["24 hrs", "Avg. quotation time"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display text-3xl sm:text-4xl text-forest font-medium">{n}</p>
              <p className="mt-1 text-sm text-ink/55">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Event categories */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <SectionHeading eyebrow="Occasions" title="Browse by event type" />
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon];
            return (
              <button
                key={c.name}
                onClick={() => navigate("/search")}
                className="group flex flex-col items-center gap-3 rounded-[24px] bg-white shadow-card hover:shadow-soft transition-shadow p-6"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest group-hover:bg-forest group-hover:text-cream transition-colors">
                  <Icon size={22} />
                </span>
                <span className="text-[15px] font-medium text-ink/80">{c.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Popular halls */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <SectionHeading eyebrow="Handpicked" title="Popular halls near you" />
          <Pill to="/search" variant="outline" icon={ArrowRight} iconRight>
            View all halls
          </Pill>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HALLS.slice(0, 3).map((h) => (
            <HallCard key={h.id} hall={h} favorited={favs.includes(h.id)} onToggleFavorite={toggleFav} />
          ))}
        </div>
      </section>

      {/* Featured venue banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <div className="relative rounded-[32px] overflow-hidden grid lg:grid-cols-2 bg-forest">
          <div className="p-10 sm:p-14 flex flex-col justify-center">
            <p className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase mb-4">Featured venue</p>
            <h3 className="font-display text-cream text-3xl sm:text-4xl font-medium leading-tight">
              {HALLS[2].name}
            </h3>
            <p className="mt-4 text-cream/70 leading-relaxed">{HALLS[2].description}</p>
            <div className="mt-6 flex items-center gap-6 text-cream/80 text-sm">
              <span className="flex items-center gap-1.5"><Star size={15} className="fill-gold-light text-gold-light" /> {HALLS[2].rating} rating</span>
              <span className="flex items-center gap-1.5"><Users size={15} /> {HALLS[2].capacity}</span>
            </div>
            <div className="mt-8">
              <Pill to={`/hall/${HALLS[2].id}`} variant="gold" icon={ArrowRight} iconRight>
                Explore this venue
              </Pill>
            </div>
          </div>
          <div className="relative h-72 lg:h-auto">
            <Img src={HALLS[2].cover} alt={HALLS[2].name} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <SectionHeading eyebrow="End to end" title="Everything for your event, in one place" desc="Add catering, decor, music and photography while you book — no juggling multiple vendors." />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_ICONS.map((s) => (
            <div key={s.label} className="rounded-[24px] bg-white shadow-card p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest">
                <s.icon size={20} />
              </span>
              <h4 className="mt-5 font-display text-lg text-forest font-medium">{s.label}</h4>
              <p className="mt-2 text-sm text-ink/55 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <SectionHeading eyebrow="Simple process" title="Book your hall in four steps" align="center" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            ["Search & compare", "Filter halls by location, date, guest count and budget."],
            ["Check availability", "See real-time open dates and time slots for each venue."],
            ["Add services", "Bundle catering, decor, music and photography."],
            ["Confirm & pay", "Review your quotation and secure your date with an advance."],
          ].map(([t, d], i) => (
            <div key={t} className="text-center sm:text-left">
              <span className="font-display text-4xl text-gold-light" style={{ WebkitTextStroke: "1.5px #B8863B", color: "transparent" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-3 font-display text-lg text-forest font-medium">{t}</h4>
              <p className="mt-2 text-sm text-ink/55 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <SectionHeading eyebrow="Real celebrations" title="Loved by couples & event planners" />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="rounded-[24px] bg-white shadow-card p-7 flex flex-col">
              <Quote size={26} className="text-gold-light" />
              <p className="mt-4 text-[15px] text-ink/75 leading-relaxed flex-1">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <Img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-forest">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 mt-20 sm:mt-28">
        <div className="rounded-[32px] bg-forest-soft p-10 sm:p-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <p className="flex items-center justify-center lg:justify-start gap-2 text-forest/70 text-sm font-medium mb-3">
              <ShieldCheck size={16} /> Secure payments · Verified venues
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-forest font-medium leading-tight">
              Your celebration deserves the perfect setting
            </h3>
          </div>
          <Pill to="/search" size="lg" icon={ArrowRight} iconRight>
            Start planning your event
          </Pill>
        </div>
      </section>
    </div>
  );
}
