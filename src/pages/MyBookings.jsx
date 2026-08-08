import { useState } from "react";
import { CalendarDays, Users, MapPin, ArrowRight, CalendarX2 } from "lucide-react";
import Img from "../components/Img";
import Pill from "../components/Pill";
import { HALLS, currency } from "../data/halls";

const TABS = ["Upcoming", "Pending", "Completed", "Cancelled"];

const BOOKINGS = [
  { id: "HB10234", hall: HALLS[0], status: "Upcoming", date: "Sat, 14 Feb 2027", guests: 300, amount: 535000, paid: 160500 },
  { id: "HB10198", hall: HALLS[2], status: "Pending", date: "Sun, 22 Mar 2027", guests: 550, amount: 720000, paid: 0 },
  { id: "HB09876", hall: HALLS[4], status: "Completed", date: "Fri, 8 Nov 2025", guests: 220, amount: 285000, paid: 285000 },
  { id: "HB09650", hall: HALLS[1], status: "Cancelled", date: "Sat, 3 Aug 2025", guests: 180, amount: 190000, paid: 0 },
];

const STATUS_STYLE = {
  Upcoming: "bg-forest-soft text-forest",
  Pending: "bg-gold-light/50 text-gold",
  Completed: "bg-forest-soft text-forest-3",
  Cancelled: "bg-rose/10 text-rose",
};

export default function MyBookings() {
  const [tab, setTab] = useState("Upcoming");
  const filtered = BOOKINGS.filter((b) => b.status === tab);

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-10">
      <h1 className="font-display text-3xl text-forest font-medium">My Bookings</h1>
      <p className="mt-2 text-ink/55">Track every event you've planned with HallBook.</p>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              tab === t ? "bg-forest text-cream" : "bg-white text-ink/60 border border-cream-line hover:border-forest/40"
            }`}
          >
            {t} <span className="ml-1 text-xs opacity-70">({BOOKINGS.filter((b) => b.status === t).length})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[28px] bg-white shadow-card p-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest">
            <CalendarX2 size={22} />
          </span>
          <p className="mt-5 font-display text-xl text-forest font-medium">No {tab.toLowerCase()} bookings</p>
          <p className="mt-2 text-sm text-ink/55">Halls you book will show up here.</p>
          <Pill to="/search" className="mt-6">Find a hall</Pill>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-5">
          {filtered.map((b) => (
            <div key={b.id} className="rounded-[26px] bg-white shadow-card p-5 sm:p-6 flex flex-col sm:flex-row gap-5">
              <Img src={b.hall.cover} alt={b.hall.name} className="h-32 sm:h-28 sm:w-40 rounded-2xl object-cover shrink-0" />
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display text-lg text-forest font-medium">{b.hall.name}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLE[b.status]}`}>{b.status}</span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/55"><MapPin size={13} /> {b.hall.location}</p>
                  <div className="mt-2 flex items-center gap-4 text-sm text-ink/55">
                    <span className="flex items-center gap-1.5"><CalendarDays size={13} /> {b.date}</span>
                    <span className="flex items-center gap-1.5"><Users size={13} /> {b.guests} guests</span>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                  <div className="text-right">
                    <p className="text-xs text-ink/45">Booking ID</p>
                    <p className="text-sm font-semibold text-forest">{b.id}</p>
                  </div>
                  <Pill to={`/my-bookings/${b.id}`} size="sm" variant="outline" icon={ArrowRight} iconRight>
                    Details
                  </Pill>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
