import { createContext, useContext, useState } from "react";

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  // Add the latest booking to the beginning of the list
  const addBooking = (booking) => {
    setBookings((prevBookings) => [booking, ...prevBookings]);
  };

  // Remove a booking by its ID
  const removeBooking = (bookingId) => {
    setBookings((prevBookings) =>
      prevBookings.filter(
        (booking) => booking._id !== bookingId
      )
    );
  };

  const value = {
    bookings,
    setBookings,
    addBooking,
    removeBooking,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => useContext(BookingContext);