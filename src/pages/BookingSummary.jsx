import { CalendarDays, Users, Clock, MapPin, Tag, ArrowRight, Edit3 } from "lucide-react";
import BookingSteps from "../components/BookingSteps";
import Pill from "../components/Pill";
import Img from "../components/Img";
import { HALLS, currency } from "../data/halls";

const SELECTED_SERVICES = [
  { name: "Gold Menu — 40 dishes + live counters", qty: "300 guests", price: 435000 },
  { name: "Royal theme with mandap", qty: "flat", price: 95000 },
];

export default function BookingSummary() {
  const hall = HALLS[0];
  const hallPrice = hall.price;
  const servicesTotal = SELECTED_SERVICES.reduce((s, i) => s + i.price, 0);
  const subtotal = hallPrice + servicesTotal;
  const discount = 15000;
  const taxable = subtotal - discount;
  const tax = Math.round(taxable * 0.18);
  const total = taxable + tax;
  const advance = Math.round(total * 0.3);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-10">
      <BookingSteps current={3} />

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="rounded-[28px] bg-white shadow-card overflow-hidden">
            <div className="flex gap-4 p-6">
              <Img src={hall.cover} alt={hall.name} className="h-24 w-32 rounded-2xl object-cover shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-xl text-forest font-medium">{hall.name}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/55"><MapPin size={13} /> {hall.location}</p>
                <p className="mt-1 text-sm text-ink/55">{currency(hallPrice)} venue rental</p>
              </div>
              <Pill to={`/hall/${hall.id}`} variant="ghost" size="sm">Change</Pill>
            </div>
          </div>

          <div className="rounded-[28px] bg-white shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg text-forest font-medium">Event details</h3>
              <Pill to="/booking/event-details" variant="ghost" size="sm" icon={Edit3}>Edit</Pill>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2 text-ink/70"><CalendarDays size={15} className="text-gold" /> Sat, 14 Feb 2027</div>
              <div className="flex items-center gap-2 text-ink/70"><Clock size={15} className="text-gold" /> 6:00 PM – 11:00 PM</div>
              <div className="flex items-center gap-2 text-ink/70"><Users size={15} className="text-gold" /> 300 guests · Wedding</div>
            </div>
          </div>

          <div className="rounded-[28px] bg-white shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg text-forest font-medium">Services & add-ons</h3>
              <Pill to="/booking/services" variant="ghost" size="sm" icon={Edit3}>Edit</Pill>
            </div>
            <div className="flex flex-col divide-y divide-cream-line">
              {SELECTED_SERVICES.map((s) => (
                <div key={s.name} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-ink/80">{s.name}</p>
                    <p className="text-xs text-ink/45">{s.qty}</p>
                  </div>
                  <p className="font-medium text-forest">{currency(s.price)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Price breakdown */}
        <div className="rounded-[28px] bg-white shadow-soft p-7 h-fit lg:sticky lg:top-24">
          <h3 className="font-display text-lg text-forest font-medium">Price breakdown</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm">
            <div className="flex justify-between text-ink/65"><span>Hall rental</span><span>{currency(hallPrice)}</span></div>
            <div className="flex justify-between text-ink/65"><span>Services & add-ons</span><span>{currency(servicesTotal)}</span></div>
            <div className="flex justify-between text-forest-3"><span className="flex items-center gap-1.5"><Tag size={13} /> Early bird discount</span><span>−{currency(discount)}</span></div>
            <div className="flex justify-between text-ink/65"><span>GST (18%)</span><span>{currency(tax)}</span></div>
          </div>
          <div className="mt-4 pt-4 border-t border-cream-line flex justify-between items-center">
            <span className="font-medium text-forest">Total amount</span>
            <span className="font-display text-2xl text-forest font-medium">{currency(total)}</span>
          </div>
          <div className="mt-3 rounded-2xl bg-forest-soft px-4 py-3 flex justify-between items-center">
            <span className="text-sm font-medium text-forest">Advance payment (30%)</span>
            <span className="font-semibold text-forest">{currency(advance)}</span>
          </div>

          <Pill to="/payment" className="w-full mt-6" size="lg" icon={ArrowRight} iconRight>
            Proceed to payment
          </Pill>
          <p className="mt-4 text-xs text-center text-ink/40">Balance due 7 days before your event</p>
        </div>
      </div>
    </div>
  );
}
