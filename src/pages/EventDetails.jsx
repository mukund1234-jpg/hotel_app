import { useState } from "react";
import { Gem, GlassWater, HeartHandshake, Cake, Heart, Briefcase, PartyPopper, ArrowRight } from "lucide-react";
import BookingSteps from "../components/BookingSteps";
import Pill from "../components/Pill";
import Img from "../components/Img";
import { HALLS } from "../data/halls";

const TYPES = [
  { name: "Wedding", icon: Gem },
  { name: "Reception", icon: GlassWater },
  { name: "Engagement", icon: HeartHandshake },
  { name: "Birthday", icon: Cake },
  { name: "Anniversary", icon: Heart },
  { name: "Corporate", icon: Briefcase },
  { name: "Other", icon: PartyPopper },
];

export default function EventDetails() {
  const hall = HALLS[0];
  const [type, setType] = useState("Wedding");

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-10">
      <BookingSteps current={1} />

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-[28px] bg-white shadow-card p-6 sm:p-9">
          <h1 className="font-display text-2xl sm:text-3xl text-forest font-medium">Tell us about your event</h1>
          <p className="mt-2 text-sm text-ink/55">We'll tailor availability, pricing and services to your event.</p>

          <div className="mt-7">
            <label className="block text-[13px] font-semibold text-forest mb-3">Event type</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {TYPES.map((t) => (
                <button
                  key={t.name}
                  onClick={() => setType(t.name)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border py-4 transition-colors ${
                    type === t.name ? "border-forest bg-forest-soft" : "border-cream-line hover:border-forest/30"
                  }`}
                >
                  <t.icon size={19} className={type === t.name ? "text-forest" : "text-ink/50"} />
                  <span className="text-xs font-medium text-ink/70">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-[13px] font-semibold text-forest mb-2">Event date</span>
              <input type="date" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
            </label>
            <label className="block">
              <span className="block text-[13px] font-semibold text-forest mb-2">Number of guests</span>
              <input placeholder="e.g. 300" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
            </label>
            <label className="block">
              <span className="block text-[13px] font-semibold text-forest mb-2">Start time</span>
              <input type="time" defaultValue="18:00" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
            </label>
            <label className="block">
              <span className="block text-[13px] font-semibold text-forest mb-2">End time</span>
              <input type="time" defaultValue="23:00" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
            </label>
          </div>

          <div className="mt-5">
            <label className="block text-[13px] font-semibold text-forest mb-2">Your requirements</label>
            <div className="flex flex-wrap gap-2">
              {["Vegetarian only", "Live music", "Valet parking", "Stage & lighting", "Bridal suite", "Wheelchair access"].map((r) => (
                <label key={r} className="flex items-center gap-2 rounded-full border border-cream-line px-4 py-2 text-sm text-ink/70 has-[:checked]:border-forest has-[:checked]:bg-forest-soft has-[:checked]:text-forest cursor-pointer">
                  <input type="checkbox" className="accent-forest" />
                  {r}
                </label>
              ))}
            </div>
          </div>

          <label className="block mt-5">
            <span className="block text-[13px] font-semibold text-forest mb-2">Special instructions</span>
            <textarea
              rows={4}
              placeholder="Tell the venue anything else they should know — theme, accessibility needs, VIP guests, etc."
              className="w-full rounded-2xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest resize-none"
            />
          </label>

          <div className="mt-8 flex justify-end">
            <Pill to="/booking/services" size="lg" icon={ArrowRight} iconRight>
              Continue to services
            </Pill>
          </div>
        </div>

        <div className="rounded-[28px] overflow-hidden bg-white shadow-card h-fit lg:sticky lg:top-24">
          <Img src={hall.cover} alt={hall.name} className="h-40 w-full object-cover" />
          <div className="p-6">
            <p className="text-xs text-ink/45">Booking for</p>
            <h3 className="font-display text-lg text-forest font-medium mt-1">{hall.name}</h3>
            <p className="text-sm text-ink/55 mt-1">{hall.location}</p>
            <div className="mt-4 pt-4 border-t border-cream-line text-sm text-ink/60 space-y-2">
              <p>Event type: <span className="text-forest font-medium">{type}</span></p>
              <p>Capacity: <span className="text-forest font-medium">{hall.capacity}</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
