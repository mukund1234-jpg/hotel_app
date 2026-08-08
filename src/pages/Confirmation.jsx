import { CheckCircle2, CalendarDays, Users, MapPin, Download, Share2 } from "lucide-react";
import Pill from "../components/Pill";
import Img from "../components/Img";
import { HALLS, currency } from "../data/halls";

export default function Confirmation() {
  const hall = HALLS[0];

  return (
    <div className="w-full max-w-lg">
      <div className="rounded-[28px] bg-white shadow-soft overflow-hidden">
        <div className="bg-forest-soft px-8 pt-10 pb-8 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-cream">
            <CheckCircle2 size={30} />
          </span>
          <h1 className="mt-5 font-display text-2xl text-forest font-medium">Booking Confirmed!</h1>
          <p className="mt-2 text-sm text-ink/60">Your celebration is officially on the calendar.</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest shadow-card">
            Confirmation No. HB10234
          </p>
        </div>

        <div className="p-8">
          <div className="flex gap-4">
            <Img src={hall.cover} alt={hall.name} className="h-20 w-24 rounded-2xl object-cover shrink-0" />
            <div>
              <h3 className="font-display text-lg text-forest font-medium">{hall.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/55"><MapPin size={13} /> {hall.location}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl bg-cream-deep/60 p-4">
              <p className="flex items-center gap-1.5 text-ink/45 text-xs"><CalendarDays size={13} /> Event date</p>
              <p className="mt-1 font-semibold text-forest">Sat, 14 Feb 2027</p>
            </div>
            <div className="rounded-2xl bg-cream-deep/60 p-4">
              <p className="flex items-center gap-1.5 text-ink/45 text-xs"><Users size={13} /> Guests</p>
              <p className="mt-1 font-semibold text-forest">300 guests</p>
            </div>
          </div>

          <div className="mt-4 flex justify-between items-center rounded-2xl bg-forest-soft px-4 py-4">
            <span className="text-sm font-medium text-forest">Amount paid</span>
            <span className="font-display text-xl text-forest font-medium">{currency(160500)}</span>
          </div>

          <div className="mt-6 flex gap-3">
            <Pill variant="outline" className="flex-1" icon={Download}>Download</Pill>
            <Pill variant="outline" className="flex-1" icon={Share2}>Share</Pill>
          </div>
          <Pill to="/my-bookings/HB10234" className="w-full mt-3" size="lg">
            View Booking
          </Pill>
        </div>
      </div>
    </div>
  );
}
