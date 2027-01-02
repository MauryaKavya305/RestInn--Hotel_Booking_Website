import express from "express";

// Booking controller functions
import {checkAvailabilityAPI, createBooking,getUserBookings,getHotelBookings,stripePayment,verifyPayment,
    cancelBooking} from "../controllers/bookingController.js";

// Middleware that checks whether the user is logged in
import { protect } from "../middleware/authMiddleware.js";

// Create a router for booking-related APIs
const bookingRouter = express.Router();

//Public Routes - These APIs can be accessed without logging in.

// Check whether a room is available
bookingRouter.post("/check-availability",checkAvailabilityAPI);

//Protected Routes - User must be logged in.The protect middleware runs first.

// Create a new booking
bookingRouter.post("/book",protect,createBooking);

// Get bookings of the logged-in user
bookingRouter.get("/user",protect,getUserBookings);

// Get bookings for the logged-in hotel owner
bookingRouter.get("/hotel",protect,getHotelBookings);

// Create Stripe payment session
bookingRouter.post("/stripe-payment",protect,stripePayment);

// Verify Stripe payment
bookingRouter.post("/verify-payment",protect,verifyPayment);

// Cancel an existing booking
bookingRouter.put("/cancel/:bookingId",protect,cancelBooking);

export default bookingRouter;