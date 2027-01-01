import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";

const Loader = () => {
  const { navigate, axios, getToken } = useAppContext();
  const { bookingId } = useParams();

  const [completed, setCompleted] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  useEffect(() => {
    if (!bookingId) {
      navigate("/");
      return;
    }

    let successTimer;
    let redirectTimer;

    const verifyBooking = async () => {
      try {
        const token = await getToken();

        const { data } = await axios.post(
          "/api/bookings/verify-payment",
          { bookingId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.success) {
          setVerificationSuccess(true);

          successTimer = setTimeout(() => {
            setCompleted(true);
          }, 4000);

          redirectTimer = setTimeout(() => {
            navigate("/my-bookings");
          }, 6500);
        } else {
          navigate("/my-bookings");
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
        navigate("/my-bookings");
      }
    };

    verifyBooking();

    return () => {
      clearTimeout(successTimer);
      clearTimeout(redirectTimer);
    };
  }, [bookingId, axios, getToken, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 px-6">

      {!completed ? (
        <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center">

          <div className="mx-auto w-24 h-24 border-[6px] border-blue-200 border-t-blue-600 rounded-full animate-spin mb-8"></div>

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Processing Your Booking
          </h2>

          <p className="text-gray-500 mb-8">
            Please wait while we confirm your reservation.
          </p>

          <div className="space-y-4 text-left">

            <div className="flex items-center gap-3 text-green-600 font-semibold">
              <CheckCircle2 size={20} />
              Booking Created
            </div>

            <div className="flex items-center gap-3 text-green-600 font-semibold">
              <CheckCircle2 size={20} />
              Payment Verified
            </div>

            <div className="flex items-center gap-3 text-blue-600 font-semibold animate-pulse">
              <div className="w-4 h-4 rounded-full bg-blue-600"></div>
              Confirming Reservation...
            </div>

          </div>

          <div className="mt-8 w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div className="h-full bg-blue-600 animate-[loading_4s_linear_forwards]"></div>
          </div>

        </div>
      ) : (
        <div className="bg-white shadow-2xl rounded-3xl p-12 w-full max-w-lg text-center animate-in fade-in zoom-in duration-700">

          <CheckCircle2
            size={110}
            className="mx-auto text-green-500 mb-6 animate-bounce"
          />

          <h1 className="text-4xl font-black text-gray-900 mb-3">
            {verificationSuccess
              ? "Booking Confirmed!"
              : "Verification Failed"}
          </h1>

          <p className="text-gray-600 text-lg leading-relaxed">
            {verificationSuccess ? (
              <>
                Congratulations! 🎉
                <br />
                Your hotel reservation has been successfully confirmed.
              </>
            ) : (
              <>
                We couldn't verify your payment.
                <br />
                Please contact support if the amount has been deducted.
              </>
            )}
          </p>

          <div className="mt-6 text-sm text-gray-400">
            Redirecting to My Bookings...
          </div>

        </div>
      )}
    </div>
  );
};

export default Loader;