import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { userData, storeRecentSearchCities } from '../controllers/userController.js'; 

const userRouter = express.Router();

// Get logged-in user's profile
userRouter.get("/", protect, userData);

// Save user's recently searched cities
userRouter.post("/store-recent-search", protect, storeRecentSearchCities);

export default userRouter;