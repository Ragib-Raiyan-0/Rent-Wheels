import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

import { useAuth } from "../context/AuthContext";
import { getCarById, createBooking } from "../utils/api";
import { toast } from "react-toastify";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingDates, setBookingDates] = useState({
    startDate: new Date(),
    endDate: new Date(Date.now() + 86400000) // Tomorrow
  });
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchCarDetails();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      const response = await getCarById(id);
      setCar(response.data);
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load car details");
      navigate("/browse-cars");
    } finally {
      setLoading(false);
    }
  };

  const calculateDays = () => {
    const diffTime = Math.abs(bookingDates.endDate - bookingDates.startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
  };

  const calculateTotal = () => {
    if (!car) return 0;
    return car.price * calculateDays();
  };

  const handleBook = async () => {
    if (!user) {
      toast.error("Please login to book a car");
      navigate("/login", { state: { from: `/cars/${id}` } });
      return;
    }

    if (car.status !== "available") {
      toast.error("This car is not available for booking");
      return;
    }

    setBooking(true);
    try {
      await createBooking({
        carId: id,
        bookingDate: bookingDates.startDate,
        returnDate: bookingDates.endDate
      });

      toast.success("Booking confirmed successfully!");
      navigate("/my-bookings");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-600">Car not found</h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto"
      >
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 hover:text-blue-800 flex items-center"
        >
          ← Back to cars
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Car Images */}
          <div>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={car.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800"}
              alt={car.name}
              className="w-full h-96 object-cover rounded-2xl shadow-xl"
            />
          </div>

          {/* Car Details */}
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
                <div className="flex items-center space-x-4">
                  <span className={`px-4 py-1 rounded-full text-sm font-semibold ${car.status === 'available'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                    }`}>
                    {car.status.toUpperCase()}
                  </span>
                  <span className="text-gray-600">{car.category}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">${car.price}<span className="text-lg text-gray-500">/day</span></p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-xl font-semibold mb-3">Description</h3>
                <p className="text-gray-700">{car.description || "Premium vehicle with excellent features and comfort."}</p>
              </div>

              {/* Specifications */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">{car.location}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Provider</p>
                  <p className="font-medium">{car.providerName}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="font-medium">{car.providerEmail}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-500">Added On</p>
                  <p className="font-medium">{new Date(car.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Booking Section */}
              {car.status === "available" && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="bg-blue-50 p-6 rounded-2xl border border-blue-200"
                >
                  <h3 className="text-xl font-semibold mb-4">Book This Car</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pick-up Date
                      </label>
                      <DatePicker
                        selected={bookingDates.startDate}
                        onChange={(date) => setBookingDates({ ...bookingDates, startDate: date })}
                        minDate={new Date()}
                        className="w-full p-3 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Return Date
                      </label>
                      <DatePicker
                        selected={bookingDates.endDate}
                        onChange={(date) => setBookingDates({ ...bookingDates, endDate: date })}
                        minDate={bookingDates.startDate}
                        className="w-full p-3 border rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Daily Rate</span>
                      <span className="font-medium">${car.price} × {calculateDays()} days</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-blue-600">${calculateTotal()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleBook}
                    disabled={booking}
                    className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50 font-semibold text-lg"
                  >
                    {booking ? (
                      <span className="flex items-center justify-center">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing...
                      </span>
                    ) : (
                      "Book Now"
                    )}
                  </button>

                  {!user && (
                    <p className="text-sm text-gray-600 mt-3 text-center">
                      Please login to complete booking
                    </p>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CarDetails;