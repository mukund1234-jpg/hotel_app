import { useMemo, useState } from "react";
import { Check, ArrowRight, UtensilsCrossed, Flower2, Music, Camera, ParkingCircle } from "lucide-react";
import BookingSteps from "../components/BookingSteps";
import Pill from "../components/Pill";
import Img from "../components/Img";
import { SERVICES, currency } from "../data/halls";

const ICONS = { UtensilsCrossed, Flower2, Music, Camera, ParkingCircle };

export default function Services() {
  const [selected, setSelected] = useState({
    "svc-catering-gold": true,
    "svc-decor-royal": true,
  });
  const guests = 300;

  const toggle = (id) => setSelected((s) => ({ ...s, [id]: !s[id] }));

  const total = useMemo(() => {
    let sum = 0;
    SERVICES.forEach((cat) =>
      cat.items.forEach((item) => {
        if (selected[item.id]) {
          sum += item.unit === "per guest" ? item.price * guests : item.price;
        }
      })
    );
    return sum;
  }, [selected]);

  const count = Object.values(selected).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-10 pb-32">
      <BookingSteps current={2} />

      <div className="mt-8">
        <h1 className="font-display text-2xl sm:text-3xl text-forest font-medium">Choose services & add-ons</h1>
        <p className="mt-2 text-sm text-ink/55">Bundle everything for your event — pricing updates instantly.</p>
      </div>

      <div className="mt-8 flex flex-col gap-10">
        {SERVICES.map((cat) => {
          const Icon = ICONS[cat.icon];
          return (
            <div key={cat.category}>
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-soft text-forest">
                  <Icon size={18} />
                </span>
                <h2 className="font-display text-xl text-forest font-medium">{cat.category}</h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map((item) => {
                  const active = !!selected[item.id];
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggle(item.id)}
                      className={`text-left rounded-[22px] overflow-hidden bg-white border-2 transition-colors shadow-card ${
                        active ? "border-forest" : "border-transparent"
                      }`}
                    >
                      <div className="relative h-32">
                        <Img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                        <span
                          className={`absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full ${
                            active ? "bg-forest text-cream" : "bg-white/85 text-transparent"
                          }`}
                        >
                          <Check size={14} />
                        </span>
                      </div>
                      <div className="p-4">
                        <p className="text-sm font-semibold text-forest leading-snug">{item.name}</p>
                        <p className="mt-1 text-sm text-ink/55">
                          {currency(item.price)} <span className="text-xs">{item.unit}</span>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sticky total bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-cream-line shadow-soft">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-ink/45">{count} service{count !== 1 ? "s" : ""} selected</p>
            <p className="font-display text-xl text-forest font-medium">{currency(total)}</p>
          </div>
          <Pill to="/booking/summary" size="lg" icon={ArrowRight} iconRight>
            Continue to summary
          </Pill>
        </div>
      </div>
    </div>
  );
}
