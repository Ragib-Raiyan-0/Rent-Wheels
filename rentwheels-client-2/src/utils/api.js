import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("access-token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Cars API
export const getCars = () => api.get("/cars");
export const getFeaturedCars = () => api.get("/cars/featured");
export const getCarById = (id) => api.get(`/cars/${id}`);
export const addCar = (carData) => api.post("/cars", carData);
export const updateCar = (id, carData) => api.put(`/cars/${id}`, carData);
export const deleteCar = (id) => api.delete(`/cars/${id}`);
export const getMyListings = () => api.get("/my-listings");

// Bookings API
export const createBooking = (bookingData) => api.post("/bookings", bookingData);
export const getMyBookings = () => api.get("/my-bookings");

export default api;