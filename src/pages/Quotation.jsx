import { useParams } from "react-router-dom";
import { Leaf, Download, Send, Clock3 } from "lucide-react";
import Pill from "../components/Pill";
import { HALLS, currency } from "../data/halls";

export default function Quotation() {
  const { id } = useParams();
  const hall = HALLS[0];

  const lines = [
    { label: "Hall rental — The Verdant Manor", qty: "1 event", rate: hall.price, amount: hall.price },
    { label: "Gold Menu catering", qty: "300 guests × ₹1,450", rate: 1450, amount: 435000 },
    { label: "Royal theme decoration with mandap", qty: "1 event", rate: 95000, amount: 95000 },
    { label: "DJ with sound system", qty: "1 event", rate: 28000, amount: 28000 },
  ];
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const discount = 15000;
  const taxable = subtotal - discount;
  const tax = Math.round(taxable * 0.18);
  const total = taxable + tax;

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <h1 className="font-display text-2xl sm:text-3xl text-forest font-medium">Quotation</h1>
        <div className="flex gap-3">
          <Pill variant="outline" icon={Download}>Download PDF</Pill>
          <Pill icon={Send}>Send by email</Pill>
        </div>
      </div>

      <div className="rounded-[28px] bg-white shadow-card p-8 sm:p-12">
        <div className="flex items-start justify-between flex-wrap gap-6 pb-8 border-b border-cream-line">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream"><Leaf size={18} /></span>
            <span className="font-display text-xl text-forest font-medium">HallBook</span>
          </div>
          <div className="text-right text-sm text-ink/55">
            <p className="font-semibold text-forest">Quotation #{id}-Q1</p>
            <p>Issued: 2 Jan 2027</p>
            <p className="flex items-center justify-end gap-1.5 mt-1 text-gold font-medium">
              <Clock3 size={13} /> Valid until 16 Jan 2027
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 py-8 border-b border-cream-line text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 mb-2">Billed to</p>
            <p className="font-medium text-forest">Ananya Sharma</p>
            <p className="text-ink/55">ananya.sharma@email.com</p>
            <p className="text-ink/55">+91 98765 43210</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink/40 mb-2">Event</p>
            <p className="font-medium text-forest">Wedding Reception</p>
            <p className="text-ink/55">Sat, 14 Feb 2027 · 6 PM – 11 PM</p>
            <p className="text-ink/55">{hall.name}, {hall.location}</p>
          </div>
        </div>

        <div className="py-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink/40">
                <th className="pb-3">Description</th>
                <th className="pb-3">Quantity</th>
                <th className="pb-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-line">
              {lines.map((l) => (
                <tr key={l.label}>
                  <td className="py-3.5 text-ink/75">{l.label}</td>
                  <td className="py-3.5 text-ink/50">{l.qty}</td>
                  <td className="py-3.5 text-right font-medium text-forest">{currency(l.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 flex justify-end">
            <div className="w-full sm:w-72 flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between text-ink/65"><span>Subtotal</span><span>{currency(subtotal)}</span></div>
              <div className="flex justify-between text-forest-3"><span>Discount</span><span>−{currency(discount)}</span></div>
              <div className="flex justify-between text-ink/65"><span>GST (18%)</span><span>{currency(tax)}</span></div>
              <div className="flex justify-between pt-2.5 border-t border-cream-line font-display text-lg text-forest font-medium">
                <span>Total</span><span>{currency(total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-cream-line text-xs text-ink/45 leading-relaxed">
          This quotation is valid for 14 days from the date of issue. A 30% advance is required to confirm the booking; the remaining balance is due 7 days prior to the event date. Prices are subject to change after the validity period.
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Pill to="/booking/summary" size="lg">Accept & continue to booking</Pill>
      </div>
    </div>
  );
}
