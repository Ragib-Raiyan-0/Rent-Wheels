import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyBookings } from "../utils/api";
import { toast } from "react-toastify";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const MyBookings = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        try {
            const response = await getMyBookings();
            setBookings(response.data);
            // eslint-disable-next-line no-unused-vars
        } catch (error) {
            toast.error("Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-800';
            case 'completed': return 'bg-blue-100 text-blue-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (!user) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-600 mb-4">Please login to view your bookings</h2>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
                <p className="text-gray-600 mb-8">Track and manage your car rentals</p>

                {bookings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
                        <p className="text-gray-500 text-xl mb-4">You haven't made any bookings yet</p>
                        <a
                            href="/cars"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            Browse Available Cars
                        </a>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking, index) => (
                            <motion.div
                                key={booking._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl shadow-lg overflow-hidden"
                            >
                                <div className="md:flex">
                                    <div className="md:w-1/3">
                                        <img
                                            src={booking.carDetails?.image}
                                            alt={booking.carDetails?.name}
                                            className="w-full h-64 md:h-full object-cover"
                                        />
                                    </div>

                                    <div className="md:w-2/3 p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold">{booking.carDetails?.name}</h3>
                                                <p className="text-gray-600">{booking.carDetails?.category}</p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <h4 className="font-semibold mb-2">Booking Details</h4>
                                                <div className="space-y-2 text-gray-700">
                                                    <p>📅 Pick-up: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                                                    <p>📅 Return: {new Date(booking.returnDate).toLocaleDateString()}</p>
                                                    <p>💰 Total: <span className="font-bold">${booking.totalPrice}</span></p>
                                                    <p>📝 Booking ID: {booking._id.slice(-8)}</p>
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="font-semibold mb-2">Car Details</h4>
                                                <div className="space-y-2 text-gray-700">
                                                    <p>🏷️ Daily Rate: ${booking.carDetails?.price}/day</p>
                                                    <p>📍 Location: {booking.carDetails?.location}</p>
                                                    <p>👤 Provider: {booking.carDetails?.providerName}</p>
                                                    <p>📧 Contact: {booking.carDetails?.providerEmail}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex space-x-3">
                                            <a
                                                href={`/cars/${booking.carId}`}
                                                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                                            >
                                                View Car Details
                                            </a>
                                            <button className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
                                                Contact Provider
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default MyBookings;