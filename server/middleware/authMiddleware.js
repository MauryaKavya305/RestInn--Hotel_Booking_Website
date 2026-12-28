import User from "../models/user.js";
import { clerkClient } from "@clerk/express";

// Middleware: Protect Routes
// Purpose:
// 1. Check if the request is from an authenticated Clerk user.
// 2. Find that user in our MongoDB database.
// 3. If the user doesn't exist yet, create one.
// 4. Attach the user object to req.user.
// 5. Continue to the controller.

export const protect = async (req, res, next) => {
    try {
        // STEP 1 : Check whether Clerk middleware has attached req.auth
        if (!req.auth) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated",
            });
        }

        // STEP 2 : Get authentication information from Clerk
        const auth = req.auth();
        // auth looks something like:
        // {
        //     userId: "user_2abcxyz",
        //     sessionId: "...",
        //     ...
        // }

        if (!auth.userId) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated",
            });
        }

        // Store logged-in user's Clerk ID
        const clerkUserId = auth.userId;

        // STEP 3 : Check whether this user already exists in our MongoDB database
        let user = await User.findById(clerkUserId);

        // STEP 4 : If user is not found, fetch profile from Clerk and create one
        if (!user) {
            console.log("User not found in MongoDB.");
            console.log("Creating new user...");

            // Get complete profile from Clerk
            const clerkUser = await clerkClient.users.getUser(clerkUserId);

            // Extract Email
            let email = "";
            if (clerkUser.emailAddresses && clerkUser.emailAddresses.length > 0) {
                email = clerkUser.emailAddresses[0].emailAddress;
            }

            // Email is compulsory
            if (!email) {
                return res.status(400).json({
                    success: false,
                    message: "Email not found in Clerk profile",
                });
            }

            // Extract Username
            let username = "";

            // First preference -> First Name + Last Name
            if (clerkUser.firstName || clerkUser.lastName) {
                username = `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim();
            }

            // Second preference -> Clerk username
            else if (clerkUser.username) username = clerkUser.username;

            // Third preference -> Email before '@'
            else username = email.split("@")[0];

            // Extract Profile Image
            const image = clerkUser.imageUrl || "";

            // Create user in MongoDB
            user = await User.create({
                // Use Clerk userId as MongoDB _id
                _id: clerkUserId,
                username,
                email,
                image,
                role: "user",
                recentSearchCities: [],
            });
            console.log("New user created successfully.");
        }

        // STEP 5 : Store user object inside request
        // Controllers can now directly use:req.user
        req.user = user;

        // STEP 6 : Continue to the next middleware/controller
        next();
    } catch (error) {
        console.log("Error in protect middleware");
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};