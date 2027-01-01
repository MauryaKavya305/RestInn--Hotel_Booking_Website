import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { ClerkProvider, useAuth } from "@clerk/react";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

import Home from "./pages/Home";
import AllHotels from "./pages/AllHotels";
import HotelDetails from "./pages/HotelDetails";
import RoomDetails from "./pages/RoomDetails";
import MyBookings from "./pages/MyBookings";
import AddHotel from "./pages/AddHotel";
import AddRoom from "./pages/AddRoom";
import OwnerDashboard from "./pages/OwnerDashboard";

import { AppProvider } from "./context/AppContext";
import { BookingProvider } from "./context/BookingContext";

// Clerk Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key");
}

// Protect routes that require authentication
const ProtectedRoute = ({ children }) => {
  const { isSignedIn } = useAuth();

  if (!isSignedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppContent = () => {
  const location = useLocation();

  // Hide Navbar and Footer on owner-related pages
  const hideLayout =
    location.pathname === "/owner-dashboard" ||
    location.pathname === "/add-room" ||
    location.pathname === "/add-hotel";

  return (
    <>
      {!hideLayout && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/all-hotels" element={<AllHotels />} />
        <Route path="/hotel/:hotelId" element={<HotelDetails />} />
        <Route path="/room/:id" element={<RoomDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/loader/:nextUrl/:bookingId" element={<Loader />} />

        {/* Protected Routes */}
        <Route
          path="/add-hotel"
          element={
            <ProtectedRoute>
              <AddHotel />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner-dashboard"
          element={
            <ProtectedRoute>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-room"
          element={
            <ProtectedRoute>
              <AddRoom />
            </ProtectedRoute>
          }
        />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

function App() {
  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      afterSignOutUrl="/"
    >
      <BrowserRouter>
        <AppProvider>
          <BookingProvider>
            <AppContent />
            <Toaster position="top-right" />
          </BookingProvider>
        </AppProvider>
      </BrowserRouter>
    </ClerkProvider>
  );
}

export default App;