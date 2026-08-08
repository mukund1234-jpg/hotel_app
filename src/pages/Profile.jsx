import { useState } from "react";
import { Camera, User, Phone, Mail, MapPin, Bell, Lock, LogOut, CreditCard, ChevronRight } from "lucide-react";
import Img from "../components/Img";
import Pill from "../components/Pill";
import { PHOTOS } from "../data/halls";

const TABS = ["Personal Info", "Preferences", "Payment Methods", "Security"];

export default function Profile() {
  const [tab, setTab] = useState("Personal Info");
  const [prefs, setPrefs] = useState({ email: true, sms: true, whatsapp: false, offers: true });

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 py-8 sm:py-10">
      <h1 className="font-display text-3xl text-forest font-medium">My Profile</h1>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="rounded-[28px] bg-white shadow-card p-7 h-fit">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <Img src={PHOTOS.avatar1} alt="Ananya Sharma" className="h-24 w-24 rounded-full object-cover" />
              <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-forest text-cream border-2 border-white">
                <Camera size={14} />
              </button>
            </div>
            <h3 className="mt-4 font-display text-lg text-forest font-medium">Ananya Sharma</h3>
            <p className="text-sm text-ink/50">Member since Jan 2025</p>
          </div>

          <nav className="mt-7 flex flex-col gap-1">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                  tab === t ? "bg-forest-soft text-forest" : "text-ink/60 hover:bg-cream-deep"
                }`}
              >
                {t} <ChevronRight size={14} />
              </button>
            ))}
            <button className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-rose mt-2 hover:bg-rose/5">
              <LogOut size={15} /> Log out
            </button>
          </nav>
        </div>

        <div className="lg:col-span-2 rounded-[28px] bg-white shadow-card p-6 sm:p-8">
          {tab === "Personal Info" && (
            <div>
              <h3 className="font-display text-xl text-forest font-medium mb-6">Personal information</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[13px] font-semibold text-forest mb-2">Full name</span>
                  <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                    <User size={15} className="text-ink/40" />
                    <input defaultValue="Ananya Sharma" className="w-full text-sm outline-none" />
                  </div>
                </label>
                <label className="block">
                  <span className="block text-[13px] font-semibold text-forest mb-2">Phone number</span>
                  <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                    <Phone size={15} className="text-ink/40" />
                    <input defaultValue="+91 98765 43210" className="w-full text-sm outline-none" />
                  </div>
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-[13px] font-semibold text-forest mb-2">Email address</span>
                  <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                    <Mail size={15} className="text-ink/40" />
                    <input defaultValue="ananya.sharma@email.com" className="w-full text-sm outline-none" />
                  </div>
                </label>
                <label className="block sm:col-span-2">
                  <span className="block text-[13px] font-semibold text-forest mb-2">City</span>
                  <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                    <MapPin size={15} className="text-ink/40" />
                    <input defaultValue="Mumbai, Maharashtra" className="w-full text-sm outline-none" />
                  </div>
                </label>
              </div>
              <Pill className="mt-7">Save changes</Pill>
            </div>
          )}

          {tab === "Preferences" && (
            <div>
              <h3 className="font-display text-xl text-forest font-medium mb-6">Saved preferences</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {["Weddings", "Outdoor venues", "Vegetarian catering", "Budget: ₹1.5L – 3L"].map((p) => (
                  <span key={p} className="rounded-full bg-forest-soft text-forest px-4 py-2.5 text-sm font-medium text-center">{p}</span>
                ))}
              </div>
              <h4 className="flex items-center gap-2 font-semibold text-forest mb-4"><Bell size={16} /> Notification preferences</h4>
              <div className="flex flex-col gap-1">
                {Object.entries({ email: "Email notifications", sms: "SMS updates", whatsapp: "WhatsApp updates", offers: "Offers & recommendations" }).map(([k, label]) => (
                  <label key={k} className="flex items-center justify-between py-3 border-b border-cream-line last:border-0">
                    <span className="text-sm text-ink/70">{label}</span>
                    <button
                      onClick={() => setPrefs((p) => ({ ...p, [k]: !p[k] }))}
                      className={`w-11 h-6 rounded-full relative transition-colors ${prefs[k] ? "bg-forest" : "bg-cream-deep"}`}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${prefs[k] ? "translate-x-5" : "translate-x-0.5"}`} />
                    </button>
                  </label>
                ))}
              </div>
            </div>
          )}

          {tab === "Payment Methods" && (
            <div>
              <h3 className="font-display text-xl text-forest font-medium mb-6">Saved payment methods</h3>
              <div className="flex flex-col gap-3">
                {[["HDFC Bank Credit Card", "•••• 4821"], ["UPI", "ananya@okhdfcbank"]].map(([n, d]) => (
                  <div key={n} className="flex items-center gap-3 rounded-2xl border border-cream-line px-4 py-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-soft text-forest"><CreditCard size={16} /></span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-forest">{n}</p>
                      <p className="text-xs text-ink/50">{d}</p>
                    </div>
                    <button className="text-xs font-medium text-rose">Remove</button>
                  </div>
                ))}
              </div>
              <Pill variant="outline" className="mt-5">+ Add payment method</Pill>
            </div>
          )}

          {tab === "Security" && (
            <div>
              <h3 className="font-display text-xl text-forest font-medium mb-6">Security</h3>
              <label className="block mb-5">
                <span className="block text-[13px] font-semibold text-forest mb-2">Current password</span>
                <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                  <Lock size={15} className="text-ink/40" />
                  <input type="password" defaultValue="••••••••" className="w-full text-sm outline-none" />
                </div>
              </label>
              <label className="block mb-5">
                <span className="block text-[13px] font-semibold text-forest mb-2">New password</span>
                <div className="flex items-center gap-2 rounded-xl border border-cream-line px-4 py-3">
                  <Lock size={15} className="text-ink/40" />
                  <input type="password" placeholder="Enter new password" className="w-full text-sm outline-none" />
                </div>
              </label>
              <Pill>Update password</Pill>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
