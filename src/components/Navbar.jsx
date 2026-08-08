import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Bell, Heart, User, Leaf } from "lucide-react";

const LINKS = [
  { to: "/search", label: "Find Halls" },
  { to: "/my-bookings", label: "My Bookings" },
  { to: "/help", label: "Help" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-cream-line/70">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-[76px] items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream">
              <Leaf size={18} strokeWidth={2.2} />
            </span>
            <span className="font-display text-[22px] font-medium text-forest tracking-tight">
              HallBook
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-[15px] font-medium transition-colors ${
                    isActive ? "bg-forest-soft text-forest" : "text-ink/70 hover:text-forest hover:bg-forest-soft/60"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/favorites"
              className="flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-forest-soft transition-colors"
              aria-label="Favorites"
            >
              <Heart size={19} />
            </Link>
            <Link
              to="/notifications"
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-forest hover:bg-forest-soft transition-colors"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-rose" />
            </Link>
            <Link
              to="/profile"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-soft text-forest hover:bg-cream-deep transition-colors"
              aria-label="Profile"
            >
              <User size={18} />
            </Link>
            <Link
              to="/login"
              className="ml-2 inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-[15px] font-semibold text-cream hover:bg-forest-2 transition-colors shadow-card"
            >
              Log in
            </Link>
          </div>

          <button
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-forest"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-cream-line bg-cream px-5 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-2xl text-[15px] font-medium ${
                    isActive ? "bg-forest-soft text-forest" : "text-ink/70"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <NavLink to="/favorites" onClick={() => setOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-medium text-ink/70">
              Favorites
            </NavLink>
            <NavLink to="/notifications" onClick={() => setOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-medium text-ink/70">
              Notifications
            </NavLink>
            <NavLink to="/profile" onClick={() => setOpen(false)} className="px-4 py-3 rounded-2xl text-[15px] font-medium text-ink/70">
              My Profile
            </NavLink>
          </nav>
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="mt-3 flex justify-center rounded-full bg-forest px-5 py-3 text-[15px] font-semibold text-cream"
          >
            Log in
          </Link>
        </div>
      )}
    </header>
  );
}
