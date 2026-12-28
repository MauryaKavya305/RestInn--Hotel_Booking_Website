import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import {createRoom,getRooms,getRoomById,getRoomsByHotel,getOwnerRooms,toggleRoomAvailability,
    deleteRoom} from "../controllers/roomController.js";

const roomRouter = express.Router();

// to upload max 4 images of a hotel's room while creating it by owner
roomRouter.post("/", protect, upload.array("images", 4), createRoom);

// to display all rooms in a hotel
roomRouter.get("/", getRooms);

// owner can see the info about the rooms
roomRouter.get("/owner", protect, getOwnerRooms);

// to find the room of a hotel
roomRouter.get("/hotel/:hotelId", getRoomsByHotel);

// to get a room 
roomRouter.get("/:id", getRoomById);

// to mark whether room is available or not
roomRouter.post("/toggle-availability", protect, toggleRoomAvailability);

// to delete the info of room
roomRouter.delete("/:roomId", protect, deleteRoom);

export default roomRouter;
