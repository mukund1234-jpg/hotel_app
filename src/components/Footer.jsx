import { Link } from "react-router-dom";
import { Leaf, AtSign, Globe, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

const COLS = [
  {
    title: "Explore",
    links: [
      { label: "Find Halls", to: "/search" },
      { label: "Weddings", to: "/search" },
      { label: "Corporate Events", to: "/search" },
      { label: "Favorites", to: "/favorites" },
    ],
  },
  {
    title: "Manage",
    links: [
      { label: "My Bookings", to: "/my-bookings" },
      { label: "Notifications", to: "/notifications" },
      { label: "Profile & Settings", to: "/profile" },
      { label: "Help & Support", to: "/help" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About HallBook", to: "/help" },
      { label: "List your venue", to: "/help" },
      { label: "Careers", to: "/help" },
      { label: "Privacy & Terms", to: "/help" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream/80 mt-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-gold-light">
                <Leaf size={18} />
              </span>
              <span className="font-display text-[22px] font-medium text-cream">HallBook</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-xs text-cream/60">
              Discover, compare and book premium banquet halls for weddings, receptions and every occasion worth celebrating.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[AtSign, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 hover:bg-cream/20 transition-colors"
                  aria-label="social link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="col-span-1 md:col-span-1">
              <h4 className="text-cream text-sm font-semibold tracking-wide uppercase mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-cream/60 hover:text-cream transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h4 className="text-cream text-sm font-semibold tracking-wide uppercase mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li className="flex items-center gap-2"><Phone size={14} /> +91 98765 43210</li>
              <li className="flex items-center gap-2"><Mail size={14} /> hello@hallbook.in</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> Mumbai, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/45">
          <p>© {new Date().getFullYear()} HallBook Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/help">Privacy Policy</Link>
            <Link to="/help">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
