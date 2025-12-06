import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyListings, deleteCar, updateCar } from "../utils/api";
import { toast } from "react-toastify";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";


const MyListings = () => {
  const { user } = useAuth();
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCar, setEditingCar] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    category: "Sedan",
    price: "",
    location: "",
    image: "",
    status: "available"
  });

  useEffect(() => {
    if (user) {
      fetchListings();
    }
  }, [user]);

  const fetchListings = async () => {
    try {
      const response = await getMyListings();
      setListings(response.data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load your listings");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;
    
    try {
      await deleteCar(id);
      setListings(listings.filter(car => car._id !== id));
      toast.success("Car deleted successfully");
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to delete car");
    }
  };

  const handleEdit = (car) => {
    setEditingCar(car._id);
    setEditForm({
      name: car.name,
      description: car.description,
      category: car.category,
      price: car.price,
      location: car.location,
      image: car.image,
      status: car.status
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateCar(editingCar, editForm);
      await fetchListings();
      setEditingCar(null);
      toast.success("Car updated successfully");
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to update car");
    }
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-600 mb-4">Please login to view your listings</h2>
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
        <h1 className="text-4xl font-bold mb-2">My Listings</h1>
        <p className="text-gray-600 mb-8">Manage your listed cars</p>

        {listings.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
            <p className="text-gray-500 text-xl mb-4">You haven't listed any cars yet</p>
            <a
              href="/add-car"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Add Your First Car
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {listings.map((car, index) => (
              <motion.div
                key={car._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                {editingCar === car._id ? (
                  // Edit Form
                  <form onSubmit={handleUpdate} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                        className="p-3 border rounded-lg"
                        placeholder="Car Name"
                        required
                      />
                      <select
                        value={editForm.category}
                        onChange={(e) => setEditForm({...editForm, category: e.target.value})}
                        className="p-3 border rounded-lg"
                      >
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="Luxury">Luxury</option>
                        <option value="Electric">Electric</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <input
                        type="number"
                        value={editForm.price}
                        onChange={(e) => setEditForm({...editForm, price: e.target.value})}
                        className="p-3 border rounded-lg"
                        placeholder="Price"
                        required
                      />
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) => setEditForm({...editForm, location: e.target.value})}
                        className="p-3 border rounded-lg"
                        placeholder="Location"
                        required
                      />
                      <select
                        value={editForm.status}
                        onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                        className="p-3 border rounded-lg"
                      >
                        <option value="available">Available</option>
                        <option value="booked">Booked</option>
                      </select>
                    </div>
                    
                    <textarea
                      value={editForm.description}
                      onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                      className="w-full p-3 border rounded-lg mb-4"
                      rows="3"
                      placeholder="Description"
                      required
                    />
                    
                    <input
                      type="url"
                      value={editForm.image}
                      onChange={(e) => setEditForm({...editForm, image: e.target.value})}
                      className="w-full p-3 border rounded-lg mb-4"
                      placeholder="Image URL"
                      required
                    />
                    
                    <div className="flex space-x-3">
                      <button
                        type="submit"
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                      >
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCar(null)}
                        className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  // Car Card
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold">{car.name}</h3>
                          <div className="flex items-center space-x-2 mt-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              car.status === 'available' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {car.status}
                            </span>
                            <span className="text-gray-600">• {car.category}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">${car.price}<span className="text-sm text-gray-500">/day</span></p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-4">{car.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                        <div>
                          <p className="text-sm text-gray-500">Location</p>
                          <p className="font-medium">{car.location}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Bookings</p>
                          <p className="font-medium">{car.bookingCount || 0}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Added</p>
                          <p className="font-medium">{new Date(car.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleEdit(car)}
                          className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(car._id)}
                          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                        <a
                          href={`/cars/${car._id}`}
                          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                          View Details
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default MyListings;