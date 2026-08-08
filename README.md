# HallBook — Banquet Hall Booking SaaS UI

A premium, customer-facing banquet hall booking web app UI built with React, React Router and Tailwind CSS v4.

## Screens included (20)
1. Home — hero search, categories, popular halls, featured venue, services, testimonials
2. Hall Search Results — filters, sorting, hall cards
3. Hall Details — gallery, facilities, services, sticky booking card
4. Photo Gallery — album filters + lightbox
5. Availability Calendar — month view with time slots
6. Event Details — event type, date/time, requirements
7. Services & Add-ons — catering, decor, DJ, photography, facilities
8. Booking Summary — price breakdown, advance payment
9. Login / Register — phone/email OTP + social login
10. Booking Confirmation
11. My Bookings — Upcoming / Pending / Completed / Cancelled tabs
12. Booking Details — status timeline, payment, documents
13. Quotation — itemised, GST, discount, validity
14. Payment — UPI / Card / Net banking / Wallet
15. Payment Success — transaction receipt
16. Customer Profile — personal info, preferences, payment methods, security
17. Notifications — filterable feed
18. Help & Support — FAQ, contact form
19. Favorites — saved halls + compare
20. System States — skeleton loading, empty states, no results, unavailable hall, payment failure, cancellation

A floating menu (bottom-right) links directly to every screen for quick review.

## Getting started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Stack
- React 19 + Vite
- React Router v6
- Tailwind CSS v4 (CSS-first config in `src/index.css`)
- lucide-react icons
- Fraunces (display) + Inter (body) via Google Fonts

## Design system
- Colors: forest green (`--color-forest`), cream/white backgrounds, gold accent — defined as CSS variables in `src/index.css`
- Cards: 22–28px rounded corners, soft shadows (`shadow-card` / `shadow-soft`)
- Buttons: pill-shaped (`Pill` component, `src/components/Pill.jsx`) with primary / gold / outline / ghost / white variants

## Notes
- All data is mocked in `src/data/halls.js` — no backend is wired up; this is a UI/UX prototype.
- Photography is pulled from Unsplash; the `Img` component (`src/components/Img.jsx`) gracefully falls back to a brand-colored gradient if an image fails to load.
