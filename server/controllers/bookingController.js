import Booking from "../models/booking.js";
import Room from "../models/room.js";
import Hotel from "../models/hotel.js";
import User from "../models/user.js";
import Stripe from "stripe";

const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);

// check if a room is available for the given date range
const checkAvailability = async ({ room, checkInDate, checkOutDate }) => {
    try {
        const bookings = await Booking.find({
            room,
            status: { $ne: "cancelled" },
            checkInDate: { $lt: checkOutDate },
            checkOutDate: { $gt: checkInDate },
        });

        return bookings.length === 0;
    } catch (error) {
        console.error("Availability Error:", error);
        return false;
    }
};

// POST /api/bookings/check-availability
// export const checkAvailabilityAPI = async (req, res) => {
//     try {
//         const { room, checkInDate, checkOutDate } = req.body;
//         const isAvailable = await checkAvailability({ checkInDate, checkOutDate, room });
//         res.json({ success: true, isAvailable });
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// POST /api/bookings/book
export const createBooking = async (req, res) => {
    try {
        const { room, checkInDate, checkOutDate, guests } = req.body;

        const user = req.user._id;
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        // Validate dates
        if (checkOut <= checkIn) {
            return res.status(400).json({
                success: false,
                message: "Check-out date must be after check-in date",
            });
        }

        const isAvailable = await checkAvailability({ checkInDate, checkOutDate, room });
        if (!isAvailable) {
            return res.status(400).json({ success: false, message: "Room is not available for selected dates" });
        }

        const roomData = await Room.findById(room).populate("hotel");
        if (!roomData) return res.status(400).json({ success: false, message: "Room not found" });
        
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        const totalPrice = roomData.pricePerNight * nights;

        const booking = await Booking.create({
            user,
            room,
            hotel: roomData.hotel._id,
            guests: Number(guests),
            checkInDate,
            checkOutDate,
            totalPrice,
        });

        res.status(201).json({ success: true, message: "Booking created successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Failed to create booking" });
    }
};

// GET /api/bookings/user
export const getUserBookings = async (req, res) => {
    try {
        const user = req.user._id;
        const bookings = await Booking.find({ user }).populate("room hotel").sort({ createdAt: -1 });

        return res.status(200).json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: "Failed to fetch bookings" });
    }
};

// GET /api/bookings/hotel
export const getHotelBookings = async (req, res) => {
    try {
        const hotels = await Hotel.find({
            owner: req.user._id
        });

        if (!hotels.length) {
            return res.status(404).json({
                success: false,
                message: "No hotels found for this user"
            });
        }

        const hotelIds = hotels.map(hotel => hotel._id);

        const bookings = await Booking.find({
            hotel: { $in: hotelIds }
        }).populate("room hotel").sort({ createdAt: -1 });

        const bookingsWithUsers = await Promise.all(
            bookings.map(async (booking) => {
                const user = await User.findOne({
                    _id: booking.user
                });

                return {
                    ...booking.toObject(),
                    user,
                };
            })
        );

        //console.log("HOTEL ID:", hotel._id);
        // console.log("BOOKINGS FOUND:", bookings.length);
        // console.log("BOOKINGS:", bookings);
        // console.log("FIRST BOOKING USER:", bookings[0]?.user);

        //const totalBookings = bookings.length;
        const totalBookings = bookingsWithUsers.length;

        // const totalRevenue = bookings
        const totalRevenue = bookingsWithUsers
            .filter(
                booking =>
                    booking.isPaid &&
                    booking.status !== "cancelled"
            )
            .reduce(
                (acc, booking) => acc + booking.totalPrice,
                0
            );

        // res.json({ success: true, dashboardData: { totalBookings, totalRevenue, bookings } });
        res.json({
            success: true,
            dashboardData: {
                totalBookings,
                totalRevenue,
                bookings: bookingsWithUsers,
            }
        });
    } catch (error) {
        res.json({ success: false, message: "Failed to fetch hotel bookings" });
    }
};


export const stripePayment = async (req, res) => {
    console.log("STRIPE PAYMENT API HIT");
    console.log(req.body);

    try {
        const { bookingId } = req.body;
        const booking = await Booking.findById(bookingId);
        console.log("BOOKING:", booking);

        const roomData = await Room.findById(booking.room).populate("hotel");
        console.log("ROOM DATA:", roomData);
        console.log("STRIPE KEY:", process.env.STRIPE_SECRET_KEY);
        const totalPrice = booking.totalPrice;

        const { origin } = req.headers;
        console.log("ORIGIN:", origin);

        const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);

        const line_items = [
            {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: roomData.hotel.name,
                    },
                    unit_amount: totalPrice * 100
                },
                quantity: 1,
            },
        ]

        // create checkOut Session
        const session = await stripeInstance.checkout.sessions.create({
            line_items,
            mode: 'payment',
            success_url: `${origin}/loader/payment-success/${booking._id}`,
            cancel_url: `${origin}/my-bookings`,
            metadata: {
                bookingId: booking._id.toString(),
            },
        });
        console.log("SESSION CREATED:", session.url);
        console.log("SESSION SUCCESS URL:", session.success_url);

        res.json({ success: true, url: session.url })
    } catch (error) {
        console.log("STRIPE ERROR:");
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

export const verifyPayment = async (req, res) => {
    try {
        const { bookingId } = req.body;

        await Booking.findByIdAndUpdate(
            bookingId,
            {
                isPaid: true,
                status: "confirmed",
                paymentMethod: "Stripe",
            }
        );

        res.json({
            success: true,
            message: "Payment verified",
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: error.message,
        });
    }
};

export const cancelBooking = async (req, res) => {
    try {

        const { bookingId } = req.params;

        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.json({
                success: false,
                message: "Booking not found",
            });
        }

        // Only owner can cancel
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.json({
                success: false,
                message: "Unauthorized",
            });
        }

        booking.status = "cancelled";

        await booking.save();

        res.json({
            success: true,
            message: "Booking cancelled successfully",
        });

    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        });
    }
};