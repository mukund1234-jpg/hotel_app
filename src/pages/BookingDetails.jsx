import { useParams } from "react-router-dom";
import { Check, MapPin, CalendarDays, Users, Clock, Phone, Download, FileText, CreditCard } from "lucide-react";
import Img from "../components/Img";
import Pill from "../components/Pill";
import { HALLS, currency } from "../data/halls";

const TIMELINE = [
  { label: "Booking requested", date: "2 Jan 2027", done: true },
  { label: "Quotation sent", date: "2 Jan 2027", done: true },
  { label: "Advance paid", date: "3 Jan 2027", done: true },
  { label: "Booking confirmed", date: "3 Jan 2027", done: true },
  { label: "Balance payment due", date: "7 Feb 2027", done: false },
  { label: "Event day", date: "14 Feb 2027", done: false },
];

export default function BookingDetails() {
  const { id } = useParams();
  const hall = HALLS[0];

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gold">Booking {id}</p>
          <h1 className="mt-1 font-display text-3xl text-forest font-medium">{hall.name}</h1>
        </div>
        <span className="rounded-full bg-forest-soft text-forest px-4 py-2 text-sm font-semibold">Upcoming</span>
      </div>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="rounded-[28px] bg-white shadow-card overflow-hidden">
            <Img src={hall.cover} alt={hall.name} className="h-52 w-full object-cover" />
            <div className="p-6">
              <p className="flex items-center gap-1.5 text-sm text-ink/55"><MapPin size={14} /> {hall.location}</p>
              <div className="mt-4 grid sm:grid-cols-3 gap-4 text-sm">
                <div><p className="text-ink/45 text-xs flex items-center gap-1.5"><CalendarDays size={13} /> Date</p><p className="mt-1 font-medium text-forest">14 Feb 2027</p></div>
                <div><p className="text-ink/45 text-xs flex items-center gap-1.5"><Clock size={13} /> Time</p><p className="mt-1 font-medium text-forest">6 PM – 11 PM</p></div>
                <div><p className="text-ink/45 text-xs flex items-center gap-1.5"><Users size={13} /> Guests</p><p className="mt-1 font-medium text-forest">300</p></div>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] bg-white shadow-card p-6">
            <h3 className="font-display text-lg text-forest font-medium mb-5">Booking status</h3>
            <div className="flex flex-col">
              {TIMELINE.map((t, i) => (
                <div key={t.label} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full shrink-0 ${t.done ? "bg-forest text-cream" : "bg-cream-deep text-ink/30"}`}>
                      {t.done ? <Check size={14} /> : <span className="h-2 w-2 rounded-full bg-current" />}
                    </span>
                    {i < TIMELINE.length - 1 && <span className={`w-px flex-1 ${t.done ? "bg-forest" : "bg-cream-line"}`} style={{ minHeight: 28 }} />}
                  </div>
                  <div className="pb-7">
                    <p className={`text-sm font-medium ${t.done ? "text-forest" : "text-ink/50"}`}>{t.label}</p>
                    <p className="text-xs text-ink/40">{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white shadow-card p-6">
            <h3 className="font-display text-lg text-forest font-medium mb-4">Selected services</h3>
            <div className="flex flex-col divide-y divide-cream-line text-sm">
              {[["Gold Menu — catering (300 guests)", 435000], ["Royal theme with mandap", 95000]].map(([n, p]) => (
                <div key={n} className="flex justify-between py-3">
                  <span className="text-ink/70">{n}</span>
                  <span className="font-medium text-forest">{currency(p)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-[28px] bg-white shadow-card p-6">
            <h3 className="font-display text-lg text-forest font-medium mb-4">Payment</h3>
            <div className="flex justify-between text-sm text-ink/65 mb-2"><span>Total amount</span><span className="font-medium text-forest">{currency(535000)}</span></div>
            <div className="flex justify-between text-sm text-ink/65 mb-2"><span>Advance paid</span><span className="font-medium text-forest-3">{currency(160500)}</span></div>
            <div className="flex justify-between text-sm text-ink/65"><span>Balance due</span><span className="font-medium text-rose">{currency(374500)}</span></div>
            <Pill to="/payment" className="w-full mt-5" icon={CreditCard}>Pay balance</Pill>
          </div>

          <div className="rounded-[28px] bg-white shadow-card p-6">
            <h3 className="font-display text-lg text-forest font-medium mb-4">Documents</h3>
            <div className="flex flex-col gap-2">
              <Pill to={`/quotation/${id}`} variant="ghost" className="w-full justify-start" icon={FileText}>View quotation</Pill>
              <Pill variant="ghost" className="w-full justify-start" icon={Download}>Download invoice</Pill>
            </div>
          </div>

          <div className="rounded-[28px] bg-forest-soft p-6">
            <h3 className="font-display text-base text-forest font-medium mb-3">Need help with this booking?</h3>
            <Pill href="tel:+919876543210" variant="white" className="w-full" icon={Phone}>Call venue manager</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}
