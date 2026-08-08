import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Sun, Sunset, Moon } from "lucide-react";
import Pill from "../components/Pill";
import BookingSteps from "../components/BookingSteps";
import { HALLS } from "../data/halls";

const SLOTS = [
  { key: "morning", label: "Morning", time: "8 AM – 1 PM", icon: Sun },
  { key: "evening", label: "Evening", time: "2 PM – 7 PM", icon: Sunset },
  { key: "night", label: "Night", time: "7 PM – 12 AM", icon: Moon },
];

function buildMonth(year, month, unavailableSet) {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }
  return cells;
}

export default function Availability() {
  const { id } = useParams();
  const hall = HALLS.find((h) => h.id === id) || HALLS[0];
  const today = new Date();
  const [cursor, setCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("evening");

  const unavailable = useMemo(() => {
    const s = new Set();
    for (let i = 0; i < 6; i++) s.add(3 + i * 5);
    return s;
  }, [cursor]);

  const cells = useMemo(() => buildMonth(cursor.getFullYear(), cursor.getMonth(), unavailable), [cursor, unavailable]);
  const monthLabel = cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const changeMonth = (delta) => setCursor((c) => new Date(c.getFullYear(), c.getMonth() + delta, 1));

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-10">
      <Link to={`/hall/${hall.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline">
        <ArrowLeft size={15} /> Back to {hall.name}
      </Link>
      <h1 className="mt-4 font-display text-3xl sm:text-[38px] text-forest font-medium">Check Availability</h1>
      <p className="mt-2 text-ink/55">{hall.name} · {hall.location}</p>

      <div className="mt-6">
        <BookingSteps current={0} />
      </div>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-[28px] bg-white shadow-card p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl text-forest font-medium">{monthLabel}</h2>
            <div className="flex items-center gap-2">
              <button onClick={() => changeMonth(-1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-line hover:bg-forest-soft">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => changeMonth(1)} className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-line hover:bg-forest-soft">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-wide text-ink/40 mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {cells.map((d, i) => {
              if (!d) return <div key={i} />;
              const isPast =
                cursor.getFullYear() === today.getFullYear() &&
                cursor.getMonth() === today.getMonth() &&
                d < today.getDate();
              const isUnavailable = unavailable.has(d) && !isPast;
              const isSelected = selectedDate === d;
              return (
                <button
                  key={i}
                  disabled={isPast || isUnavailable}
                  onClick={() => setSelectedDate(d)}
                  className={`aspect-square rounded-2xl text-sm font-medium flex items-center justify-center transition-colors
                    ${isPast ? "text-ink/25 cursor-not-allowed" : ""}
                    ${isUnavailable ? "bg-rose/10 text-rose/70 cursor-not-allowed line-through" : ""}
                    ${!isPast && !isUnavailable && !isSelected ? "bg-forest-soft/60 text-forest hover:bg-forest-soft" : ""}
                    ${isSelected ? "bg-forest text-cream shadow-card" : ""}
                  `}
                >
                  {d}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-ink/55">
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-forest-soft" /> Available</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-rose/20" /> Booked / unavailable</span>
            <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-forest" /> Selected</span>
          </div>
        </div>

        <div className="rounded-[28px] bg-white shadow-card p-7 h-fit lg:sticky lg:top-24">
          <h3 className="font-display text-lg text-forest font-medium">Time slot</h3>
          <p className="text-sm text-ink/50 mt-1">
            {selectedDate ? `${selectedDate} ${monthLabel}` : "Pick a date on the calendar"}
          </p>

          <div className="mt-5 flex flex-col gap-2.5">
            {SLOTS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSelectedSlot(s.key)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                  selectedSlot === s.key ? "border-forest bg-forest-soft" : "border-cream-line hover:border-forest/30"
                }`}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-full ${selectedSlot === s.key ? "bg-forest text-cream" : "bg-cream-deep text-forest"}`}>
                  <s.icon size={16} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest">{s.label}</p>
                  <p className="text-xs text-ink/50">{s.time}</p>
                </div>
              </button>
            ))}
          </div>

          <Pill to="/booking/event-details" className="w-full mt-6" size="lg" disabled={!selectedDate}>
            Continue to booking
          </Pill>
        </div>
      </div>
    </div>
  );
}
