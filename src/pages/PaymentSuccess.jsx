import { CheckCircle2, Download, CalendarDays, Receipt } from "lucide-react";
import Pill from "../components/Pill";
import { currency } from "../data/halls";

export default function PaymentSuccess() {
  return (
    <div className="w-full max-w-md text-center">
      <div className="rounded-[28px] bg-white shadow-soft p-8 sm:p-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest-soft text-forest-3">
          <CheckCircle2 size={32} />
        </span>
        <h1 className="mt-5 font-display text-2xl text-forest font-medium">Payment Successful</h1>
        <p className="mt-2 text-sm text-ink/55">Your advance payment has been received. A confirmation has been sent to your email.</p>

        <div className="mt-7 rounded-2xl bg-cream-deep/60 p-5 text-left text-sm space-y-3">
          <div className="flex justify-between"><span className="text-ink/50">Transaction ID</span><span className="font-medium text-forest">TXN2027011834521</span></div>
          <div className="flex justify-between"><span className="text-ink/50">Amount paid</span><span className="font-medium text-forest">{currency(160500)}</span></div>
          <div className="flex justify-between"><span className="text-ink/50">Payment method</span><span className="font-medium text-forest">UPI</span></div>
          <div className="flex justify-between"><span className="text-ink/50">Date & time</span><span className="font-medium text-forest">3 Jan 2027, 4:12 PM</span></div>
        </div>

        <div className="mt-7 flex gap-3">
          <Pill variant="outline" className="flex-1" icon={Receipt}>Receipt</Pill>
          <Pill variant="outline" className="flex-1" icon={Download}>Download</Pill>
        </div>
        <Pill to="/booking/confirmation" className="w-full mt-3" size="lg" icon={CalendarDays}>
          View booking confirmation
        </Pill>
      </div>
    </div>
  );
}
