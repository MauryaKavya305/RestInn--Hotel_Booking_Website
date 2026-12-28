import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { registerHotel, getMyHotel, updateHotel, deleteHotel,getAllHotels } from "../controllers/hotelController.js";

const hotelRouter = express.Router();

// to register in a hotel
hotelRouter.post('/', protect, registerHotel);

// to display all hotels
hotelRouter.get('/all', getAllHotels);

// to get info about the registered hotel by the owner
hotelRouter.get('/my-hotel', protect, getMyHotel);

// to update info about current hotel
hotelRouter.put('/:hotelId', protect, updateHotel);

// to delete hotel
hotelRouter.delete('/:hotelId', protect, deleteHotel);

export default hotelRouter;