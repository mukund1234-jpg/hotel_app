import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Smartphone, Landmark, Wallet, ShieldCheck, Lock } from "lucide-react";
import Pill from "../components/Pill";
import Img from "../components/Img";
import BookingSteps from "../components/BookingSteps";
import { HALLS, currency } from "../data/halls";

const METHODS = [
  { key: "upi", label: "UPI", desc: "Pay via Google Pay, PhonePe, Paytm", icon: Smartphone },
  { key: "card", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay, Amex", icon: CreditCard },
  { key: "netbanking", label: "Net Banking", desc: "All major Indian banks", icon: Landmark },
  { key: "wallet", label: "Wallet", desc: "Paytm, Amazon Pay, Mobikwik", icon: Wallet },
];

export default function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi");
  const [processing, setProcessing] = useState(false);
  const hall = HALLS[0];
  const advance = 160500;

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => navigate("/payment/success"), 1200);
  };

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center gap-2 text-sm text-forest-3 font-medium mb-6">
        <Lock size={14} /> Secure payment · 256-bit SSL encrypted
      </div>
      <h1 className="font-display text-2xl sm:text-3xl text-forest font-medium">Complete your payment</h1>

      <div className="mt-6">
        <BookingSteps current={4} />
      </div>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <form onSubmit={handlePay} className="lg:col-span-2 rounded-[28px] bg-white shadow-card p-6 sm:p-8">
          <h3 className="font-display text-lg text-forest font-medium mb-5">Choose payment method</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {METHODS.map((m) => (
              <button
                type="button"
                key={m.key}
                onClick={() => setMethod(m.key)}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-colors ${
                  method === m.key ? "border-forest bg-forest-soft" : "border-cream-line hover:border-forest/30"
                }`}
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-full shrink-0 ${method === m.key ? "bg-forest text-cream" : "bg-cream-deep text-forest"}`}>
                  <m.icon size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-forest">{m.label}</p>
                  <p className="text-xs text-ink/50">{m.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-7">
            {method === "upi" && (
              <label className="block">
                <span className="block text-[13px] font-semibold text-forest mb-2">UPI ID</span>
                <input placeholder="yourname@upi" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
              </label>
            )}
            {method === "card" && (
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block sm:col-span-2">
                  <span className="block text-[13px] font-semibold text-forest mb-2">Card number</span>
                  <input placeholder="1234 5678 9012 3456" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
                </label>
                <label className="block">
                  <span className="block text-[13px] font-semibold text-forest mb-2">Expiry</span>
                  <input placeholder="MM/YY" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
                </label>
                <label className="block">
                  <span className="block text-[13px] font-semibold text-forest mb-2">CVV</span>
                  <input placeholder="•••" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
                </label>
              </div>
            )}
            {method === "netbanking" && (
              <label className="block">
                <span className="block text-[13px] font-semibold text-forest mb-2">Select bank</span>
                <select className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest">
                  {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Mahindra"].map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
            )}
            {method === "wallet" && (
              <label className="block">
                <span className="block text-[13px] font-semibold text-forest mb-2">Registered mobile number</span>
                <input placeholder="98765 43210" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
              </label>
            )}
          </div>

          <button
            type="submit"
            disabled={processing}
            className="w-full mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-forest text-cream py-4 font-semibold hover:bg-forest-2 transition-colors disabled:opacity-70"
          >
            {processing ? "Processing payment…" : `Pay Now — ${currency(advance)}`}
          </button>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink/40">
            <ShieldCheck size={13} /> Your payment details are encrypted and never stored on our servers.
          </p>
        </form>

        <div className="rounded-[28px] bg-white shadow-card p-6 h-fit lg:sticky lg:top-24">
          <div className="flex gap-3">
            <Img src={hall.cover} alt={hall.name} className="h-16 w-20 rounded-xl object-cover shrink-0" />
            <div>
              <p className="text-sm font-semibold text-forest">{hall.name}</p>
              <p className="text-xs text-ink/50">Sat, 14 Feb 2027 · 300 guests</p>
            </div>
          </div>
          <div className="mt-5 pt-5 border-t border-cream-line flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between text-ink/65"><span>Total booking amount</span><span>{currency(535000)}</span></div>
            <div className="flex justify-between text-ink/65"><span>Advance due now (30%)</span><span className="font-medium text-forest">{currency(advance)}</span></div>
            <div className="flex justify-between text-ink/50 text-xs"><span>Balance due 7 days before event</span><span>{currency(535000 - advance)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
