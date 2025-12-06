import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

import { getCars } from "../utils/api";
import { toast } from "react-toastify";

const BrowseCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    status: ""
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await getCars();
      setCars(response.data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load cars");
    } finally {
      setLoading(false);
    }
  };

  const filteredCars = cars.filter(car => {
    return (
      (!filter.category || car.category === filter.category) &&
      (!filter.minPrice || car.price >= parseInt(filter.minPrice)) &&
      (!filter.maxPrice || car.price <= parseInt(filter.maxPrice)) &&
      (!filter.status || car.status === filter.status)
    );
  });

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
        <h1 className="text-4xl font-bold mb-2 text-center">Browse All Cars</h1>
        <p className="text-gray-600 text-center mb-8">Find your perfect ride from our extensive collection</p>
      </motion.div>

      {/* Filters */}
      <div className="mb-8 bg-white p-6 rounded-xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filter.category}
              onChange={(e) => setFilter({...filter, category: e.target.value})}
              className="w-full p-3 border rounded-lg"
            >
              <option value="">All Categories</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Luxury">Luxury</option>
              <option value="Electric">Electric</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
            <input
              type="number"
              placeholder="$ Min"
              value={filter.minPrice}
              onChange={(e) => setFilter({...filter, minPrice: e.target.value})}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
            <input
              type="number"
              placeholder="$ Max"
              value={filter.maxPrice}
              onChange={(e) => setFilter({...filter, maxPrice: e.target.value})}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filter.status}
              onChange={(e) => setFilter({...filter, status: e.target.value})}
              className="w-full p-3 border rounded-lg"
            >
              <option value="">All Status</option>
              <option value="available">Available</option>
              <option value="booked">Booked</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCars.map((car, index) => (
          <motion.div
            key={car._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className="relative">
              <img
                src={car.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600"}
                alt={car.name}
                className="w-full h-48 object-cover"
              />
              <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold ${
                car.status === 'available' 
                  ? 'bg-green-500 text-white' 
                  : 'bg-red-500 text-white'
              }`}>
                {car.status}
              </span>
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">{car.name}</h3>
              <p className="text-gray-600 mb-1"><span className="font-medium">Category:</span> {car.category}</p>
              <p className="text-gray-600 mb-1"><span className="font-medium">Price:</span> ${car.price}/day</p>
              <p className="text-gray-600 mb-4"><span className="font-medium">Location:</span> {car.location}</p>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">By: {car.providerName}</span>
                <Link
                  to={`/cars/${car._id}`}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredCars.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-xl">No cars found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

export default BrowseCars;