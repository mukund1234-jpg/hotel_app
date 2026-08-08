import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Leaf } from "lucide-react";
import DemoMenu from "./DemoMenu";

export default function MinimalLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <header className="px-6 sm:px-8 py-6">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream">
            <Leaf size={18} strokeWidth={2.2} />
          </span>
          <span className="font-display text-[22px] font-medium text-forest tracking-tight">HallBook</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center px-5 pb-16">
        <Outlet />
      </main>
      <DemoMenu />
    </div>
  );
}
