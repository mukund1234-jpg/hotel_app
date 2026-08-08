import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Mail, ArrowRight, Globe, Smartphone } from "lucide-react";
import Pill from "../components/Pill";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [method, setMethod] = useState("phone");
  const [otpSent, setOtpSent] = useState(false);

  return (
    <div className="w-full max-w-md">
      <div className="rounded-[28px] bg-white shadow-soft p-8 sm:p-10">
        <div className="flex rounded-full bg-cream-deep p-1 mb-8">
          {["login", "register"].map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setOtpSent(false);
              }}
              className={`flex-1 rounded-full py-2.5 text-sm font-semibold capitalize transition-colors ${
                mode === m ? "bg-forest text-cream" : "text-ink/50"
              }`}
            >
              {m === "login" ? "Log in" : "Create account"}
            </button>
          ))}
        </div>

        <h1 className="font-display text-2xl text-forest font-medium">
          {mode === "login" ? "Welcome back" : "Plan your event with HallBook"}
        </h1>
        <p className="mt-2 text-sm text-ink/55">
          {mode === "login" ? "Log in to manage your bookings and quotations." : "Create a free account to start booking halls."}
        </p>

        {mode === "register" && (
          <label className="block mt-6">
            <span className="block text-[13px] font-semibold text-forest mb-2">Full name</span>
            <input placeholder="Ananya Sharma" className="w-full rounded-xl border border-cream-line px-4 py-3 text-sm outline-none focus:border-forest" />
          </label>
        )}

        <div className="flex rounded-full bg-cream-deep p-1 mt-6">
          {[
            { key: "phone", label: "Phone", icon: Phone },
            { key: "email", label: "Email", icon: Mail },
          ].map((m) => (
            <button
              key={m.key}
              onClick={() => setMethod(m.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 rounded-full py-2 text-sm font-medium transition-colors ${
                method === m.key ? "bg-white text-forest shadow-card" : "text-ink/50"
              }`}
            >
              <m.icon size={14} /> {m.label}
            </button>
          ))}
        </div>

        <label className="block mt-5">
          <span className="block text-[13px] font-semibold text-forest mb-2">
            {method === "phone" ? "Mobile number" : "Email address"}
          </span>
          <div className="flex items-center rounded-xl border border-cream-line px-4 py-3 gap-2 focus-within:border-forest">
            {method === "phone" && <span className="text-sm text-ink/50">+91</span>}
            <input
              placeholder={method === "phone" ? "98765 43210" : "you@example.com"}
              className="w-full text-sm outline-none"
            />
          </div>
        </label>

        {otpSent ? (
          <label className="block mt-5">
            <span className="block text-[13px] font-semibold text-forest mb-2">Enter OTP</span>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <input
                  key={i}
                  maxLength={1}
                  className="w-full text-center rounded-xl border border-cream-line py-3 text-lg outline-none focus:border-forest"
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-ink/45">Sent to your {method}. <button className="text-forest font-medium">Resend</button></p>
          </label>
        ) : null}

        <Pill
          className="w-full mt-6"
          size="lg"
          icon={ArrowRight}
          iconRight
          onClick={(e) => {
            e.preventDefault();
            if (!otpSent) setOtpSent(true);
            else navigate("/profile");
          }}
        >
          {otpSent ? "Verify & continue" : "Send OTP"}
        </Pill>

        <div className="flex items-center gap-3 my-6">
          <span className="h-px flex-1 bg-cream-line" />
          <span className="text-xs text-ink/40">or continue with</span>
          <span className="h-px flex-1 bg-cream-line" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 rounded-full border border-cream-line py-3 text-sm font-medium text-ink/70 hover:bg-cream-deep">
            <Globe size={16} /> Google
          </button>
          <button className="flex items-center justify-center gap-2 rounded-full border border-cream-line py-3 text-sm font-medium text-ink/70 hover:bg-cream-deep">
            <Smartphone size={16} /> Apple
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-ink/40 leading-relaxed">
          By continuing, you agree to HallBook's <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
