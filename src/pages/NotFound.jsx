import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import Pill from "../components/Pill";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex flex-col items-center justify-center px-5 text-center">
      <Link to="/" className="flex items-center gap-2.5 mb-10">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream"><Leaf size={18} /></span>
        <span className="font-display text-[22px] font-medium text-forest">HallBook</span>
      </Link>
      <p className="font-display text-6xl text-forest font-medium">404</p>
      <h1 className="mt-4 font-display text-2xl text-forest font-medium">Page not found</h1>
      <p className="mt-2 text-ink/55 max-w-sm">The page you're looking for doesn't exist or may have moved.</p>
      <Pill to="/" className="mt-8">Back to home</Pill>
    </div>
  );
}
