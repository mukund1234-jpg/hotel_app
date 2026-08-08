import { useMemo, useState } from "react";
import { MapPin, CalendarDays, Users, Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import HallCard from "../components/HallCard";
import { HALLS } from "../data/halls";

const SORTS = ["Recommended", "Price: Low to High", "Price: High to Low", "Rating: High to Low"];
const FILTERS = ["Indoor", "Outdoor", "AC", "Parking", "Rooftop", "Garden", "Waterfront"];

export default function SearchResults() {
  const [sort, setSort] = useState("Recommended");
  const [sortOpen, setSortOpen] = useState(false);
  const [active, setActive] = useState([]);
  const [favs, setFavs] = useState([]);
  const [budget, setBudget] = useState(300000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleFav = (id) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const toggleFilter = (f) => setActive((a) => (a.includes(f) ? a.filter((x) => x !== f) : [...a, f]));

  const results = useMemo(() => {
    let list = HALLS.filter((h) => h.price <= budget);
    if (active.length) {
      list = list.filter((h) => active.some((f) => h.tags.includes(f)));
    }
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "Rating: High to Low") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [active, sort, budget]);

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 py-8 sm:py-10">
      {/* Search bar */}
      <div className="bg-white rounded-[24px] shadow-card p-3 flex flex-col sm:flex-row items-stretch gap-2">
        <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60">
          <MapPin size={17} className="text-gold shrink-0" />
          <div className="flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Location</span>
            <input defaultValue="Mumbai, Maharashtra" className="w-full bg-transparent text-[15px] outline-none" />
          </div>
        </label>
        <div className="hidden sm:block w-px bg-cream-line my-2" />
        <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60">
          <CalendarDays size={17} className="text-gold shrink-0" />
          <div className="flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Event date</span>
            <input type="date" className="w-full bg-transparent text-[15px] outline-none" />
          </div>
        </label>
        <div className="hidden sm:block w-px bg-cream-line my-2" />
        <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-cream-deep/60">
          <Users size={17} className="text-gold shrink-0" />
          <div className="flex-1">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink/40">Guests</span>
            <input placeholder="e.g. 300" className="w-full bg-transparent text-[15px] outline-none" />
          </div>
        </label>
        <button className="flex items-center justify-center gap-2 rounded-2xl sm:rounded-full bg-forest text-cream px-7 py-4 font-semibold hover:bg-forest-2 transition-colors shrink-0">
          <Search size={17} /> Search
        </button>
      </div>

      <div className="mt-8 flex flex-col lg:flex-row gap-8">
        {/* Filters sidebar */}
        <aside className={`lg:w-72 shrink-0 ${filtersOpen ? "block" : "hidden lg:block"}`}>
          <div className="rounded-[24px] bg-white shadow-card p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg text-forest font-medium">Filters</h3>
              {active.length > 0 && (
                <button onClick={() => setActive([])} className="text-xs font-medium text-rose">
                  Clear all
                </button>
              )}
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 mb-3">Max budget</p>
            <input
              type="range"
              min="80000"
              max="300000"
              step="5000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-forest"
            />
            <p className="text-sm text-ink/60 mt-1">Up to ₹{budget.toLocaleString("en-IN")}</p>

            <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 mt-6 mb-3">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => toggleFilter(f)}
                  className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                    active.includes(f)
                      ? "bg-forest text-cream border-forest"
                      : "bg-transparent text-ink/70 border-cream-line hover:border-forest/40"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 mt-6 mb-3">Guest capacity</p>
            <div className="flex flex-col gap-2 text-sm text-ink/70">
              {["Up to 200", "200 – 500", "500 – 1000", "1000+"].map((c) => (
                <label key={c} className="flex items-center gap-2">
                  <input type="checkbox" className="accent-forest h-4 w-4 rounded" />
                  {c}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
            <div>
              <h1 className="font-display text-2xl text-forest font-medium">{results.length} halls in Mumbai</h1>
              <p className="text-sm text-ink/50 mt-1">Sat, 14 Feb 2027 · 300 guests</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen((v) => !v)}
                className="lg:hidden flex items-center gap-2 rounded-full border border-cream-line px-4 py-2.5 text-sm font-medium text-ink/70"
              >
                <SlidersHorizontal size={15} /> Filters
              </button>
              <div className="relative">
                <button
                  onClick={() => setSortOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-cream-line px-4 py-2.5 text-sm font-medium text-ink/70 bg-white"
                >
                  Sort: {sort} <ChevronDown size={14} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-soft border border-cream-line p-2 z-20">
                    {SORTS.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setSort(s);
                          setSortOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm ${
                          sort === s ? "bg-forest-soft text-forest font-medium" : "text-ink/70 hover:bg-cream-deep"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {active.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {active.map((f) => (
                <span key={f} className="flex items-center gap-1.5 rounded-full bg-forest-soft text-forest px-3 py-1.5 text-xs font-medium">
                  {f}
                  <button onClick={() => toggleFilter(f)}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <div className="rounded-[24px] bg-white shadow-card p-16 text-center">
              <p className="font-display text-xl text-forest font-medium">No halls match those filters</p>
              <p className="mt-2 text-sm text-ink/55">Try adjusting your budget or removing a filter.</p>
              <button onClick={() => { setActive([]); setBudget(300000); }} className="mt-6 rounded-full bg-forest text-cream px-6 py-3 text-sm font-semibold">
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {results.map((h) => (
                <HallCard key={h.id} hall={h} favorited={favs.includes(h.id)} onToggleFavorite={toggleFav} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
