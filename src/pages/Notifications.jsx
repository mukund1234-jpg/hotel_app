import { useState } from "react";
import { CalendarCheck, FileText, CreditCard, MessageSquare, BellOff, Check } from "lucide-react";

const NOTIFS = [
  { id: 1, type: "booking", icon: CalendarCheck, title: "Booking confirmed", desc: "Your booking at The Verdant Manor for 14 Feb 2027 is confirmed.", time: "2 hours ago", unread: true },
  { id: 2, type: "quotation", icon: FileText, title: "New quotation received", desc: "The Gilded Hall sent a quotation for your corporate gala enquiry.", time: "5 hours ago", unread: true },
  { id: 3, type: "payment", icon: CreditCard, title: "Payment reminder", desc: "Balance payment of ₹3,74,500 is due in 7 days for booking HB10234.", time: "1 day ago", unread: true },
  { id: 4, type: "message", icon: MessageSquare, title: "Message from venue owner", desc: "Cedar Court Gardens: \"We've held the poolside deck for your date.\"", time: "2 days ago", unread: false },
  { id: 5, type: "booking", icon: CalendarCheck, title: "Date change approved", desc: "Your request to move Heritage Lawns booking has been approved.", time: "4 days ago", unread: false },
  { id: 6, type: "payment", icon: CreditCard, title: "Advance payment received", desc: "We've received ₹1,60,500 towards booking HB10234.", time: "1 week ago", unread: false },
];

const FILTERS = ["All", "Bookings", "Quotations", "Payments", "Messages"];
const TYPE_MAP = { Bookings: "booking", Quotations: "quotation", Payments: "payment", Messages: "message" };

export default function Notifications() {
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState(NOTIFS);

  const visible = filter === "All" ? items : items.filter((n) => n.type === TYPE_MAP[filter]);
  const markAllRead = () => setItems((its) => its.map((n) => ({ ...n, unread: false })));

  return (
    <div className="mx-auto max-w-3xl px-5 sm:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="font-display text-3xl text-forest font-medium">Notifications</h1>
        <button onClick={markAllRead} className="text-sm font-medium text-forest hover:underline">Mark all as read</button>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
              filter === f ? "bg-forest text-cream" : "bg-white text-ink/60 border border-cream-line hover:border-forest/40"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-[28px] bg-white shadow-card p-16 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-soft text-forest"><BellOff size={22} /></span>
          <p className="mt-5 font-display text-xl text-forest font-medium">You're all caught up</p>
          <p className="mt-2 text-sm text-ink/55">No notifications in this category.</p>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-2.5">
          {visible.map((n) => (
            <button
              key={n.id}
              onClick={() => setItems((its) => its.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}
              className={`flex items-start gap-4 rounded-[22px] p-5 text-left transition-colors ${
                n.unread ? "bg-forest-soft/70" : "bg-white shadow-card"
              }`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest shrink-0 shadow-card">
                <n.icon size={17} />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-forest">{n.title}</p>
                  {n.unread && <span className="h-2 w-2 rounded-full bg-rose" />}
                </div>
                <p className="mt-1 text-sm text-ink/60 leading-relaxed">{n.desc}</p>
                <p className="mt-2 text-xs text-ink/40">{n.time}</p>
              </div>
              {!n.unread && <Check size={15} className="text-forest-3 shrink-0 mt-1" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
