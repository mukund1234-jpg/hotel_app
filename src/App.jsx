import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import MinimalLayout from "./components/MinimalLayout";

import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import HallDetails from "./pages/HallDetails";
import Gallery from "./pages/Gallery";
import Availability from "./pages/Availability";
import EventDetails from "./pages/EventDetails";
import Services from "./pages/Services";
import BookingSummary from "./pages/BookingSummary";
import Login from "./pages/Login";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import BookingDetails from "./pages/BookingDetails";
import Quotation from "./pages/Quotation";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Help from "./pages/Help";
import Favorites from "./pages/Favorites";
import SystemStates from "./pages/SystemStates";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/hall/:id" element={<HallDetails />} />
        <Route path="/hall/:id/gallery" element={<Gallery />} />
        <Route path="/hall/:id/availability" element={<Availability />} />
        <Route path="/booking/event-details" element={<EventDetails />} />
        <Route path="/booking/services" element={<Services />} />
        <Route path="/booking/summary" element={<BookingSummary />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-bookings/:id" element={<BookingDetails />} />
        <Route path="/quotation/:id" element={<Quotation />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/help" element={<Help />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/states" element={<SystemStates />} />
      </Route>

      <Route element={<MinimalLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/booking/confirmation" element={<Confirmation />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
