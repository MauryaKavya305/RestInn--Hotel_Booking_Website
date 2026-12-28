RestInn — Hotel Booking Website 🏨
A full-stack hotel booking web application where users can browse hotels, book rooms, and make payments. Hotel owners can register their 
properties, add rooms, and manage bookings through a dedicated dashboard.

Live Demo: https://rest-inn-hotel-booking-website.vercel.app
Backend API: hotel-booking-backend-chi-nine.vercel.app

📸 Screenshots
<img width="1366" height="725" alt="Screenshot (1854)" src="https://github.com/user-attachments/assets/d9452e40-88f2-4391-9185-544759beb22b" />
<img width="1366" height="727" alt="Screenshot (1855)" src="https://github.com/user-attachments/assets/9019e197-2b48-4de6-abdc-c5b41ca133be" />
<img width="1366" height="729" alt="Screenshot (1857)" src="https://github.com/user-attachments/assets/7eac1414-baed-4228-aad2-6b3948688d9c" />
<img width="1366" height="727" alt="Screenshot (1869)" src="https://github.com/user-attachments/assets/a88c6d3d-8c08-40df-bed6-c8b48eb79d4a" />
<img width="1366" height="725" alt="Screenshot (1870)" src="https://github.com/user-attachments/assets/8e0d76b7-e9d5-4df3-92e0-b79b512a522d" />
<img width="1366" height="731" alt="Screenshot (1871)" src="https://github.com/user-attachments/assets/dd4ace4f-d979-4de2-84a3-152c06d174f7" />
<img width="1366" height="729" alt="Screenshot (1872)" src="https://github.com/user-attachments/assets/97472a85-f589-44c7-9215-234ba646e684" />
<img width="1366" height="729" alt="Screenshot (1863)" src="https://github.com/user-attachments/assets/f163bb66-dd8f-4529-85d8-33ecc3d7087c" />
<img width="1366" height="731" alt="Screenshot (1864)" src="https://github.com/user-attachments/assets/c46cbc36-b61b-45e6-953a-82884d7a49b7" />
<img width="1366" height="731" alt="Screenshot (1866)" src="https://github.com/user-attachments/assets/075e1748-2815-4d66-84c7-bd398666f08e" />
<img width="1366" height="731" alt="Screenshot (1867)" src="https://github.com/user-attachments/assets/9867f134-0808-4859-b7e7-44b0584fc614" />
<img width="1366" height="729" alt="Screenshot (1868)" src="https://github.com/user-attachments/assets/ec798836-5b96-4b97-9d6d-7fbedcc9e297" />
<img width="1366" height="727" alt="Screenshot (1873)" src="https://github.com/user-attachments/assets/3620cb47-4bc3-4d10-a1b6-21f656e709d0" />

✨ Features

For Guests:
1. Browse and search 40+ hotels across India
2. Filter hotels by city, price range, and availability
3. View hotel gallery, amenities, and room details
4. Check room availability by date
5. Book rooms with guest count selection
6. Pay securely via Stripe Checkout
7. View and manage bookings (cancel anytime)

For Hotel Owners:
1. Register and manage your hotel property
2. Upload hotel images via Cloudinary
3. Add, edit, and manage room listings
4. View all bookings for your hotel

General:
1. Authentication & user management via Clerk
2. Fully responsive UI (mobile + desktop)
3. Real-time booking status updates

🛠️ Tech Stack

Frontend:
Technology              Purpose
React                  UI framework and build tool
Tailwind CSS v4        Styling
React Router DOM       Client-side routing
Axios                  HTTP requests
Clerk (React SDK)      Authentication

Backend:
Technology              Purpose
Node.js + Express      Server framework
MongoDB + Mongoose     Database
Clerk (Express SDK)    Auth middleware & webhooks
Stripe                 Payment processing
Cloudinary             Image storage

Deployment:
Frontend: Vercel
Backend: Vercel (Serverless)
Database: MongoDB Atlas
Images: Cloudinary

📁 Project Structure

RestInn--Hotel_Booking_Website/
├── client/                     # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── assets/             # Static assets & dummy data
│   │   ├── components/         # Reusable UI components
│   │   ├── context/            # App-wide context (AppContext)
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── AllHotels.jsx
│   │   │   ├── HotelDetails.jsx
│   │   │   ├── RoomDetails.jsx
│   │   │   ├── MyBookings.jsx
│   │   │   ├── OwnerDashboard.jsx
│   │   │   ├── AddHotel.jsx
│   │   │   └── AddRoom.jsx
│   │   └── App.jsx
│   ├── .env                    # Frontend environment variables
│   ├── vercel.json
│   └── package.json
│
├── server/                     # Express backend
│   ├── configs/
│   │   ├── db.js               # MongoDB connection
│   │   └── cloudinary.js       # Cloudinary config
│   ├── controllers/
│   │   ├── hotelController.js
│   │   ├── roomController.js
│   │   ├── bookingController.js
│   │   ├── userController.js
│   │   └── clerkWebhooks.js
│   ├── middleware/
│   │   └── auth.js             # Clerk auth middleware
│   ├── models/
│   │   ├── hotel.js
│   │   ├── room.js
│   │   ├── booking.js
│   │   └── user.js
│   ├── routes/
│   │   ├── hotelRoutes.js
│   │   ├── roomRoutes.js
│   │   ├── bookingRoutes.js
│   │   └── userRoutes.js
│   ├── seeds/                  # Database seed scripts
│   ├── .env                    # Backend environment variables
│   ├── vercel.json
│   ├── server.js               # Entry point
│   └── package.json

🚀 Getting Started (Local Development)

Prerequisites:
Node.js v18+
MongoDB Atlas account (or local MongoDB)
Clerk account
Stripe account
Cloudinary account

1. Clone the Repository

bashgit clone https://github.com/MauryaKavya305/RestInn--Hotel_Booking_Website.git
cd RestInn--Hotel_Booking_Website

2. Setup Backend

bashcd server
npm install

Create a .env file in the server/ folder:

envMONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/hotelBooking
CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxx
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxx
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxx

Start the backend server:

bashnpm run server

Backend will run at http://localhost:3000

3. Setup Frontend

bashcd ../client
npm install

Create a .env file in the client/ folder:

envVITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxx
VITE_BACKEND_URL=http://localhost:3000
VITE_CURRENCY=₹

Start the frontend:
bashnpm run dev

Frontend will run at http://localhost:5173

🌐 API Endpoints

Hotels:
Method      Endpoint               Description
GET        /api/hotels/all        Get all hotels
GET        /api/hotels/:id        Get single hotel
POST       /api/hotels/register   Register a new hotel (owner)
GET        /api/hotels/owner      Get hotels owned by logged-in user

Rooms:
Method      Endpoint               Description
GET        /api/rooms/:hotelId    Get rooms for a hotel
POST       /api/rooms/add         Add a new room (owner)
PUT        /api/rooms/toggle/:id  Toggle room availability

Bookings:
Method      Endpoint                      Description
POST       /api/bookings/create          Create a booking
GET        /api/bookings/user            Get user's bookings
GET        /api/bookings/hotel           Get hotel's bookings (owner)
POST       /api/bookings/stripe-payment  Initiate Stripe payment
POST       /api/bookings/verify-payment  Verify payment after redirect
PUT        /api/bookings/cancel/:id      Cancel a booking

Users:
Method        Endpoint                    Description
GET        /api/user/profile            Get user profile
PUT        /api/user/role               Update user role (guest/owner)

Webhooks:
Method        Endpoint              Description
POST        /api/clerk              Clerk user sync webhook

👨‍💻 Author
Kavya Maurya
GitHub: @MauryaKavya305
