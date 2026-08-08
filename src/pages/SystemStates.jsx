import { SearchX, CalendarX2, XCircle, Ban, RefreshCcw, AlertTriangle } from "lucide-react";
import Pill from "../components/Pill";

function StateCard({ title, children }) {
  return (
    <div className="rounded-[28px] bg-white shadow-card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold mb-4">{title}</p>
      {children}
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-[24px] bg-white shadow-card overflow-hidden">
      <div className="skeleton h-40 w-full" />
      <div className="p-5 flex flex-col gap-3">
        <div className="skeleton h-4 w-2/3 rounded-full" />
        <div className="skeleton h-3 w-1/2 rounded-full" />
        <div className="skeleton h-3 w-full rounded-full" />
        <div className="flex justify-between items-center pt-2">
          <div className="skeleton h-5 w-16 rounded-full" />
          <div className="skeleton h-8 w-24 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export default function SystemStates() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-10">
      <h1 className="font-display text-3xl text-forest font-medium">System States</h1>
      <p className="mt-2 text-ink/55">Loading, empty and error states used across HallBook.</p>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <StateCard title="Loading skeleton — hall search results">
          <div className="grid sm:grid-cols-2 gap-4">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </StateCard>

        <StateCard title="Empty — no bookings yet">
          <div className="text-center py-6">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest"><CalendarX2 size={22} /></span>
            <p className="mt-5 font-display text-lg text-forest font-medium">No bookings yet</p>
            <p className="mt-2 text-sm text-ink/55 max-w-xs mx-auto">Halls you book will appear here — start by exploring venues near you.</p>
            <Pill to="/search" className="mt-6">Find a hall</Pill>
          </div>
        </StateCard>

        <StateCard title="No search results">
          <div className="text-center py-6">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest"><SearchX size={22} /></span>
            <p className="mt-5 font-display text-lg text-forest font-medium">No halls match your search</p>
            <p className="mt-2 text-sm text-ink/55 max-w-xs mx-auto">Try a wider date range, a larger budget, or fewer filters.</p>
            <Pill variant="outline" className="mt-6">Reset filters</Pill>
          </div>
        </StateCard>

        <StateCard title="Hall unavailable on selected date">
          <div className="rounded-2xl bg-rose/5 border border-rose/20 p-5 flex gap-3">
            <Ban size={18} className="text-rose shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-rose">This hall is fully booked on 14 Feb 2027</p>
              <p className="mt-1 text-sm text-ink/60">Try a nearby date, or browse similar halls that are open that day.</p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {["12 Feb", "13 Feb", "16 Feb", "17 Feb"].map((d) => (
                  <span key={d} className="rounded-full bg-white border border-cream-line px-3 py-1.5 text-xs font-medium text-forest">{d} — open</span>
                ))}
              </div>
              <Pill variant="outline" size="sm" className="mt-4">View similar halls</Pill>
            </div>
          </div>
        </StateCard>

        <StateCard title="Payment failed">
          <div className="text-center py-6">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose/10 text-rose"><XCircle size={24} /></span>
            <p className="mt-5 font-display text-lg text-forest font-medium">Payment couldn't be completed</p>
            <p className="mt-2 text-sm text-ink/55 max-w-xs mx-auto">Your bank declined the transaction. No amount has been deducted.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Pill variant="outline" icon={RefreshCcw}>Try again</Pill>
              <Pill variant="ghost">Choose another method</Pill>
            </div>
          </div>
        </StateCard>

        <StateCard title="Booking cancelled">
          <div className="rounded-2xl bg-cream-deep/60 p-5 flex gap-3">
            <AlertTriangle size={18} className="text-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-forest">Booking HB09650 was cancelled</p>
              <p className="mt-1 text-sm text-ink/60">Cancelled on 12 Jul 2025 · Reason: Change of event date</p>
              <p className="mt-2 text-sm text-ink/60">Refund of ₹57,000 was processed to your original payment method.</p>
              <Pill variant="outline" size="sm" className="mt-4">View cancellation details</Pill>
            </div>
          </div>
        </StateCard>
      </div>
    </div>
  );
}
