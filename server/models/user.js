import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    // Use Clerk userId as MongoDB _id
    _id: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    image: { type: String, default: '' },
    role: { type: String, enum: ['user', 'hotelOwner'], default: 'user' },
    recentSearchCities: [{ type: String }],
},
// Automatically add createdAt and updatedAt
{ timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;