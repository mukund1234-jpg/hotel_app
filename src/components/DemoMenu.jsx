import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, X } from "lucide-react";

const SCREENS = [
  { label: "1. Home", to: "/" },
  { label: "2. Search Results", to: "/search" },
  { label: "3. Hall Details", to: "/hall/the-verdant-manor" },
  { label: "4. Photo Gallery", to: "/hall/the-verdant-manor/gallery" },
  { label: "5. Availability Calendar (Step 1)", to: "/hall/the-verdant-manor/availability" },
  { label: "6. Event Details (Step 2)", to: "/booking/event-details" },
  { label: "7. Services & Add-ons (Step 3)", to: "/booking/services" },
  { label: "8. Booking Summary (Step 4)", to: "/booking/summary" },
  { label: "9. Login / Register", to: "/login" },
  { label: "10. Booking Confirmation", to: "/booking/confirmation" },
  { label: "11. My Bookings", to: "/my-bookings" },
  { label: "12. Booking Details", to: "/my-bookings/HB10234" },
  { label: "13. Quotation", to: "/quotation/HB10234" },
  { label: "14. Payment (Step 5)", to: "/payment" },
  { label: "15. Payment Success", to: "/payment/success" },
  { label: "16. Customer Profile", to: "/profile" },
  { label: "17. Notifications", to: "/notifications" },
  { label: "18. Help & Support", to: "/help" },
  { label: "19. Favorites", to: "/favorites" },
  { label: "20. System States", to: "/states" },
];

export default function DemoMenu() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-72 max-h-[70vh] overflow-y-auto rounded-3xl bg-white shadow-soft border border-cream-line p-3">
          <p className="px-3 pt-2 pb-3 text-xs font-semibold uppercase tracking-wide text-ink/40">
            All 20 screens
          </p>
          <div className="flex flex-col gap-0.5">
            {SCREENS.map((s) => (
              <Link
                key={s.to}
                to={s.to}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-sm transition-colors ${
                  loc.pathname === s.to ? "bg-forest-soft text-forest font-medium" : "text-ink/70 hover:bg-cream-deep"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream shadow-soft hover:bg-forest-2 transition-colors"
        aria-label="Browse all screens"
      >
        {open ? <X size={20} /> : <LayoutGrid size={20} />}
      </button>
    </div>
  );
}
