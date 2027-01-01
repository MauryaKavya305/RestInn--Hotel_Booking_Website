import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";

const HotelDetails = () => {
  const { hotelId } = useParams();

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchRooms();
  }, [hotelId]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(
        `${backendUrl}/api/rooms/hotel/${hotelId}`
      );

      if (data.success) {
        setRooms(data.rooms);
      } else {
        setError(data.message || "Unable to fetch rooms");
      }
    } catch (error) {
      console.error(error);
      setError("Failed to load hotel rooms");
      toast.error("Failed to load hotel rooms");
    } finally {
      setLoading(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="pt-32 text-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="pt-32 text-center text-red-500 text-xl">
        {error}
      </div>
    );
  }

  // Empty State
  if (rooms.length === 0) {
    return (
      <div className="pt-32 text-center text-xl text-gray-500">
        No rooms available for this hotel.
      </div>
    );
  }

  const hotel = rooms[0]?.hotel;

  return (
    <div className="pt-28 px-6 pb-20 max-w-6xl mx-auto">
      {/* Hotel Info */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">{hotel?.name}</h1>

        <p className="text-gray-500 mt-2">
          {hotel?.city}, {hotel?.country}
        </p>
      </div>

      {/* Rooms */}
      <div className="space-y-8">
        {rooms.map((room) => (
          <div
            key={room._id}
            className="border rounded-2xl shadow-md overflow-hidden md:flex"
          >
            {/* Room Image */}
            <div className="md:w-1/3">
              <img
                src={
                  room.images?.[0] ||
                  "https://via.placeholder.com/400x300?text=No+Image"
                }
                alt={room.roomType}
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Room Details */}
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start flex-wrap gap-3">
                <h2 className="text-2xl font-bold">
                  {room.roomType}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    room.isAvailable
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {room.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <p className="text-blue-600 text-2xl font-semibold mt-3">
                ₹{Number(room.pricePerNight).toLocaleString("en-IN")}
                <span className="text-gray-500 text-base font-normal">
                  {" "}
                  / night
                </span>
              </p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mt-5">
                {room.amenities?.map((amenity, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Button */}
              <Link to={`/room/${room._id}`}>
                <button className="mt-6 bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-2 rounded-lg">
                  View Room
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelDetails;