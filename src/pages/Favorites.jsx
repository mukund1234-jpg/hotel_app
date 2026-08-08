import { useState } from "react";
import { Heart, Scale } from "lucide-react";
import HallCard from "../components/HallCard";
import Pill from "../components/Pill";
import { HALLS } from "../data/halls";

export default function Favorites() {
  const [favs, setFavs] = useState([HALLS[0].id, HALLS[2].id, HALLS[4].id]);
  const [compareMode, setCompareMode] = useState(false);
  const [compareSel, setCompareSel] = useState([]);

  const toggleFav = (id) => setFavs((f) => f.filter((x) => x !== id));
  const saved = HALLS.filter((h) => favs.includes(h.id));

  const toggleCompare = (id) =>
    setCompareSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < 3 ? [...s, id] : s));

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-display text-3xl text-forest font-medium">Favorites</h1>
          <p className="mt-2 text-ink/55">{saved.length} halls saved for later</p>
        </div>
        {saved.length > 1 && (
          <Pill variant={compareMode ? "primary" : "outline"} icon={Scale} onClick={() => setCompareMode((v) => !v)}>
            {compareMode ? "Done comparing" : "Compare halls"}
          </Pill>
        )}
      </div>

      {saved.length === 0 ? (
        <div className="mt-10 rounded-[28px] bg-white shadow-card p-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest"><Heart size={22} /></span>
          <p className="mt-5 font-display text-xl text-forest font-medium">No favorites yet</p>
          <p className="mt-2 text-sm text-ink/55">Tap the heart icon on any hall to save it here.</p>
          <Pill to="/search" className="mt-6">Browse halls</Pill>
        </div>
      ) : (
        <>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {saved.map((h) => (
              <div key={h.id} className="relative">
                {compareMode && (
                  <label className="absolute top-4 left-4 z-10 flex h-6 w-6 items-center justify-center rounded-md bg-white shadow-card cursor-pointer">
                    <input
                      type="checkbox"
                      checked={compareSel.includes(h.id)}
                      onChange={() => toggleCompare(h.id)}
                      className="accent-forest h-4 w-4"
                    />
                  </label>
                )}
                <HallCard hall={h} favorited onToggleFavorite={toggleFav} />
              </div>
            ))}
          </div>

          {compareMode && compareSel.length >= 2 && (
            <div className="mt-10 rounded-[28px] bg-white shadow-card p-6 overflow-x-auto">
              <h3 className="font-display text-lg text-forest font-medium mb-5">Comparing {compareSel.length} halls</h3>
              <table className="w-full text-sm min-w-[500px]">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-ink/40">
                    <th className="pb-3 pr-4">Hall</th>
                    {compareSel.map((id) => (
                      <th key={id} className="pb-3 px-4 font-medium text-forest">{HALLS.find((h) => h.id === id).name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-line">
                  {[
                    ["Location", (h) => h.location],
                    ["Capacity", (h) => h.capacity],
                    ["Rating", (h) => `${h.rating} (${h.reviews})`],
                    ["Starting price", (h) => `₹${h.price.toLocaleString("en-IN")}`],
                  ].map(([label, get]) => (
                    <tr key={label}>
                      <td className="py-3 pr-4 text-ink/50">{label}</td>
                      {compareSel.map((id) => (
                        <td key={id} className="py-3 px-4 text-ink/75">{get(HALLS.find((h) => h.id === id))}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
