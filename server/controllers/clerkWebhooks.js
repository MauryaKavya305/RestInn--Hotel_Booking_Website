import User from "../models/user.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
    try {
        // Create webhook verifier using secret key
        const webhookSecret = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

         // Headers sent by Clerk
        const headers = {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        };

        // Verify webhook signature
        await webhookSecret.verify(JSON.stringify(req.body), headers);

        const { data, type } = req.body;

         // Prepare user object for MongoDB
        const userData = {
            _id: data.id,
            email: data.email_addresses[0].email_address,
            username: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
            image: data.image_url,
        };

         // Handle different webhook events
        switch (type) {
            case "user.created":
                await User.create(userData);
                break;
            case "user.updated":
                await User.findByIdAndUpdate(data.id, userData);
                break;
            case "user.deleted":
                await User.findByIdAndDelete(data.id);
                break;
            default:
                break;
        }

        res.status(401).json({ success: true, message: "Webhook received successfully" });

    } catch (error) {
        console.error("Webhook error:", error.message);
        return res.status(400).json({
            success: false,
            message: "Webhook verification failed",
        });
    }
}

export default clerkWebhooks;
