import { useState } from "react";
import { Search, ChevronDown, Phone, Mail, MessageCircle, CalendarDays, CreditCard, FileQuestion, Send } from "lucide-react";
import Pill from "../components/Pill";

const FAQS = [
  { q: "How do I check if a hall is available on my event date?", a: "Open any hall's details page and select \"Open calendar\" to view live availability, or use the date filter on the search page — green dates are open, red dates are already booked." },
  { q: "How much advance do I need to pay to confirm a booking?", a: "Most venues require a 30% advance payment to confirm your booking. The remaining balance is typically due 7 days before your event date, shown clearly in your quotation." },
  { q: "Can I change my event date after booking?", a: "Yes, most halls allow one free date change subject to availability. Go to My Bookings → Booking Details and contact the venue manager to request a change." },
  { q: "How do I add services like catering or decoration?", a: "During booking, you'll reach a Services & Add-ons step where you can select catering packages, decoration themes, music, photography and more — pricing updates instantly." },
  { q: "What payment methods are accepted?", a: "HallBook accepts UPI, credit/debit cards, net banking and popular wallets. All transactions are secured with 256-bit SSL encryption." },
  { q: "How do I cancel a booking and what is the refund policy?", a: "Cancellation policies vary by venue and are listed in your quotation. You can request cancellation from Booking Details — refunds are processed within 7–10 business days." },
];

const TOPICS = [
  { icon: CalendarDays, label: "Booking help" },
  { icon: CreditCard, label: "Payments & refunds" },
  { icon: FileQuestion, label: "Quotations" },
  { icon: MessageCircle, label: "Venue communication" },
];

export default function Help() {
  const [openIdx, setOpenIdx] = useState(0);
  const [query, setQuery] = useState("");

  const filtered = FAQS.filter((f) => f.q.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <section className="bg-forest">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20 text-center">
          <p className="text-gold-light text-xs font-semibold tracking-[0.2em] uppercase mb-4">Support center</p>
          <h1 className="font-display text-cream text-3xl sm:text-5xl font-medium">How can we help?</h1>
          <div className="mt-8 mx-auto max-w-xl flex items-center gap-3 rounded-full bg-white px-5 py-4 shadow-soft">
            <Search size={18} className="text-ink/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for help articles, bookings, payments…"
              className="w-full text-sm outline-none"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOPICS.map((t) => (
            <button key={t.label} className="flex flex-col items-center gap-3 rounded-[22px] bg-white shadow-card p-6 hover:shadow-soft transition-shadow">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-soft text-forest"><t.icon size={19} /></span>
              <span className="text-sm font-medium text-ink/75">{t.label}</span>
            </button>
          ))}
        </div>

        <h2 className="mt-16 font-display text-2xl text-forest font-medium">Frequently asked questions</h2>
        <div className="mt-6 flex flex-col gap-3">
          {filtered.length === 0 && <p className="text-sm text-ink/50">No results for "{query}".</p>}
          {filtered.map((f, i) => (
            <div key={f.q} className="rounded-[22px] bg-white shadow-card overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-sm font-semibold text-forest">{f.q}</span>
                <ChevronDown size={17} className={`text-forest shrink-0 transition-transform ${openIdx === i ? "rotate-180" : ""}`} />
              </button>
              {openIdx === i && <p className="px-6 pb-5 text-sm text-ink/60 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div className="rounded-[28px] bg-forest-soft p-8">
            <h3 className="font-display text-xl text-forest font-medium">Still need help?</h3>
            <p className="mt-2 text-sm text-ink/60">Our support team responds within 2 hours, every day.</p>
            <div className="mt-6 flex flex-col gap-3">
              <Pill href="tel:+919876543210" variant="white" className="w-full justify-start" icon={Phone}>+91 98765 43210</Pill>
              <Pill href="mailto:support@hallbook.in" variant="white" className="w-full justify-start" icon={Mail}>support@hallbook.in</Pill>
              <Pill variant="white" className="w-full justify-start" icon={MessageCircle}>Start live chat</Pill>
            </div>
          </div>

          <form className="rounded-[28px] bg-white shadow-card p-8">
            <h3 className="font-display text-xl text-forest font-medium mb-5">Contact support</h3>
            <div className="flex flex-col gap-4">
              <input placeholder="Your name" className="rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
              <input placeholder="Booking ID (optional)" className="rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
              <textarea rows={3} placeholder="How can we help?" className="rounded-2xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest resize-none" />
              <Pill icon={Send} className="w-full">Send message</Pill>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
